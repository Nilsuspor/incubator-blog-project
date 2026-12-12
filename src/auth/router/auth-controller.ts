import { RequestWithBody, RequestWithUserId } from "../../core/types/request_types";
import { AuthServices } from "../application/auth.service";
import { RegistrationDto } from "../dto/registration.dto";
import { ResultStatus } from "../../core/result/resultCode";
import { HttpStatus } from "../../core/types/http-statuses";
import { Response, Request } from "express";
import { errorsHandler } from "../../core/exceptions/errors-handler";
import { resultCodeToHttpException } from "../../core/result/resulstCodeToHttpException";
import { LoginDto } from "../dto/login.dto";
import { LoginSuccessViewModel } from "../dto/login.success.view.,model";
import { ValidationErrorDto } from "../../core/types/validation-error";
import { IdType } from "../../core/types/id";
import { MeViewModel } from "../dto/me.view.model";
import { UserQueryRepository } from "../../users/repository/users.query.repository";
import { AuthRepository } from "../repository/auth-repository";

export class AuthController {
    constructor(
        private readonly authService: AuthServices,
        private readonly authRepository: AuthRepository,
        private readonly userQueryRepository: UserQueryRepository
    ) { }

    registrationHandler = async (req: RequestWithBody<RegistrationDto>, res: Response) => {
        try {
            const result = await this.authService.registerUser(req.body)

            if (result.status === ResultStatus.BadRequest) {
                res.status(HttpStatus.BadRequest).send({ errorsMessages: result.extensions })
                return;
            }
            res.sendStatus(HttpStatus.NoContent);
        } catch (e: unknown) {
            errorsHandler(e, res);
        }
    }

    activationUserHandler = async (req: RequestWithBody<{ code: string }>,
        res: Response) => {
        try {
            const result = await this.authService.confirmUser(req.body.code)

            if (result.status === ResultStatus.BadRequest) {
                res.status(HttpStatus.BadRequest).send({
                    errorsMessages: result.extensions
                })
                return
            }

            res.sendStatus(HttpStatus.NoContent)
        } catch (e: unknown) {
            errorsHandler(e, res);
        }
    }

    resendEmailHandler = async (req: RequestWithBody<{ email: string }>, res: Response) => {
        try {
            const result = await this.authService.emailResending(req.body.email)
            if (result.status === ResultStatus.BadRequest) {
                res.status(HttpStatus.BadRequest).send({ errorsMessages: result.extensions })
                return;
            }

            res.sendStatus(HttpStatus.NoContent);
        } catch (e: unknown) {
            errorsHandler(e, res);
        }
    }

    refreshTokenHandler = async (req: Request, res: Response) => {
        const userId = req.user?.id;
        const deviceId = req.deviceId;

        if (!userId || !deviceId) {
            res.sendStatus(HttpStatus.Unauthorized);
            return;
        }

        const result = await this.authService.refreshUserTokens(userId, deviceId);

        if (result.status !== ResultStatus.Success || !result.data) {
            res
                .status(resultCodeToHttpException(result.status))
                .send({ errorsMessages: result.extensions });
            return;
        }

        const { accessToken, refreshToken } = result.data;

        res.cookie('refreshToken', refreshToken, {
            httpOnly: true,
            secure: true,
        });

        res.status(HttpStatus.Ok).send({ accessToken });
    }

    loginHandler = async (req: RequestWithBody<LoginDto>,

        res: Response<LoginSuccessViewModel | ValidationErrorDto>) => {
        try {
            const { loginOrEmail, password } = req.body;


            const ip = req.ip || 'unknown';
            const title = req.headers['user-agent'] || 'Unknown device';
            const result = await this.authService.loginUser(
                loginOrEmail,
                password,
                ip,
                title
            );



            if (result.status !== ResultStatus.Success || !result.data) {
                return res.status(resultCodeToHttpException(result.status)).send({ errorsMessages: result.extensions });
            }
            const { accessToken, refreshToken } = result.data;
            res.cookie('refreshToken', refreshToken, {
                httpOnly: true,
                secure: true,
            });

            return res.status(HttpStatus.Ok).send({ accessToken });
        } catch (e: unknown) {
            errorsHandler(e, res)
        }
    }

    logOutHandler = async (req: Request, res: Response) => {
        const userId = req.user?.id;
        const deviceId = req.deviceId;

        if (!userId || !deviceId) {
            res.sendStatus(HttpStatus.Unauthorized);
            return;
        }

        const result = await this.authService.logOut(userId, deviceId);

        if (result.status !== ResultStatus.Success) {
            res
                .status(resultCodeToHttpException(result.status))
                .send({ errorsMessages: result.extensions });
            return;
        }

        res.clearCookie('refreshToken', {
            httpOnly: true,
            secure: true,
        });
        res.sendStatus(HttpStatus.NoContent);
    }

    meHandler = async (req: RequestWithUserId<IdType>, res: Response<MeViewModel>) => {
        const userId = req.user?.id as string;
        if (!userId) return res.sendStatus(HttpStatus.Unauthorized);

        const me = await this.userQueryRepository.findById(userId);

        if (!me) return res.sendStatus(HttpStatus.Unauthorized)

        const meViewModel = {
            email: me.email,
            login: me.login,
            userId: me.id
        };

        return res.status(HttpStatus.Ok).send(meViewModel);
    }

    passwordRecoveryHandler = async(req:RequestWithBody<{email:string}>, res:Response) =>{
        try{
            await this.authService.passwordRecovery(req.body.email)
            res.sendStatus(HttpStatus.NoContent);
        }catch (e: unknown) {
            errorsHandler(e, res);
        }
    }

    updatePasswordHandler = async(req: RequestWithBody<{newPassword:string, recoveryCode:string}>, res: Response)=>{
        try{
            const result = await this.authService.updatePassword(req.body.newPassword, req.body.recoveryCode)
             if (result.status === ResultStatus.BadRequest) {
                res.status(HttpStatus.BadRequest).send({ errorsMessages: result.extensions })
                return;
            }

             res.sendStatus(HttpStatus.NoContent);

        }catch (e: unknown) {
            errorsHandler(e, res);
        }
    }
}