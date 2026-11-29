import { Router } from "express";
import {  AUTH_ROUTES } from "../constant/auth.path";
import { loginHandler } from "./handlers/login-handler";
import { loginValidation } from "../adapters/auth.input-dto.validation-middlewares";
import { inputValidationResultMiddleware } from "../../core/middlewares/validation/input-validation-result.middleware";
import { accessTokenGuard } from "../middlewares/access.token.guard";
import { meHandler } from "./handlers/me-handler";
import { registrationHandler } from "./handlers/registration-handler";
import { activationUserHandler } from "./handlers/activation-user-handler";
import { resendEmailHandler } from "./handlers/resend-email-handler";
import { userInputDtoValidation } from "../../users/validation/user.input-dto.validation-middlewares";
import { emailResendingValidation } from "../validation/email-validation-dto";
import { codeValidation } from "../validation/code-dto-validation";
import { refreshTokenHandler } from "./handlers/refresh-token-handler";
import { logOutHandler } from "./handlers/log-out-handler";
import { refreshTokenGuard } from "../middlewares/refresh-token.guard.middleware";
import { rateLimitGuard } from "../../rate-limit/middlewares/rateLimitMiddleware";

export const authRouter = Router({})

authRouter.post(AUTH_ROUTES.LOGIN,
    rateLimitGuard,
    loginValidation,
    inputValidationResultMiddleware,
    loginHandler
)

authRouter.get(AUTH_ROUTES.ME,
    accessTokenGuard,
    meHandler
)

authRouter.post(AUTH_ROUTES.REGISTRATION,
    rateLimitGuard,
    userInputDtoValidation,
    inputValidationResultMiddleware,
    registrationHandler
)

authRouter.post(AUTH_ROUTES.CONFIRMATION,
    rateLimitGuard,
    codeValidation,
    inputValidationResultMiddleware,
    activationUserHandler
)

authRouter.post(AUTH_ROUTES.RESEND_EMAIL,
    rateLimitGuard,
    emailResendingValidation,
    inputValidationResultMiddleware,
    resendEmailHandler
)

authRouter.post(AUTH_ROUTES.REFRESH_TOKEN,
    refreshTokenGuard,
    refreshTokenHandler
)

authRouter.post(AUTH_ROUTES.LOGOUT,
    refreshTokenGuard,
    logOutHandler
)