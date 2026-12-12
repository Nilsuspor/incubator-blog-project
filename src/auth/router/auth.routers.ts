import { Router } from "express";
import {  AUTH_ROUTES } from "../constant/auth.path";
import { loginValidation } from "../adapters/auth.input-dto.validation-middlewares";
import { inputValidationResultMiddleware } from "../../core/middlewares/validation/input-validation-result.middleware";
import { accessTokenGuard } from "../middlewares/access.token.guard";
import { userInputDtoValidation } from "../../users/validation/user.input-dto.validation-middlewares";
import { emailValidation } from "../validation/email-validation-dto";
import { codeValidation } from "../validation/code-dto-validation";
import { refreshTokenGuard } from "../middlewares/refresh-token.guard.middleware";
import { rateLimitGuard } from "../../rate-limit/middlewares/rateLimitMiddleware";
import { authController } from "../../composition-root";
import { newPasswordValidation } from "../validation/new-password-validation";

export const authRouter = Router({})

authRouter.post(AUTH_ROUTES.LOGIN,
    rateLimitGuard,
    loginValidation,
    inputValidationResultMiddleware,
    authController.loginHandler
)

authRouter.get(AUTH_ROUTES.ME,
    accessTokenGuard,
    authController.meHandler
)

authRouter.post(AUTH_ROUTES.REGISTRATION,
    rateLimitGuard,
    userInputDtoValidation,
    inputValidationResultMiddleware,
    authController.registrationHandler
)

authRouter.post(AUTH_ROUTES.CONFIRMATION,
    rateLimitGuard,
    codeValidation,
    inputValidationResultMiddleware,
    authController.activationUserHandler
)

authRouter.post(AUTH_ROUTES.RESEND_EMAIL,
    rateLimitGuard,
    emailValidation,
    inputValidationResultMiddleware,
    authController.resendEmailHandler
)

authRouter.post(AUTH_ROUTES.REFRESH_TOKEN,
    refreshTokenGuard,
    authController.refreshTokenHandler
)

authRouter.post(AUTH_ROUTES.LOGOUT,
    refreshTokenGuard,
    authController.logOutHandler
)

authRouter.post(AUTH_ROUTES.PASSWORD_RECOVERY,
    rateLimitGuard,
    emailValidation,
    inputValidationResultMiddleware,
    authController.passwordRecoveryHandler
)

authRouter.post(AUTH_ROUTES.NEW_PASSWORD,
    rateLimitGuard,
    newPasswordValidation,
    inputValidationResultMiddleware,
    authController.updatePasswordHandler
)

