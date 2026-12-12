import { Router } from "express";
import { SECURITY_ROUTES } from "../constants/security.path";
import { refreshTokenGuard } from "../../auth/middlewares/refresh-token.guard.middleware";
import { sessionsController } from "../../composition-root";


export const sessionsRouter = Router({})

sessionsRouter.get(SECURITY_ROUTES.DEVICES,
    refreshTokenGuard,
    sessionsController.getActiveSessionsHandler
)

sessionsRouter.delete(SECURITY_ROUTES.DEVICES,
    refreshTokenGuard,
    sessionsController.deleteOtherSessionsHandler
)

sessionsRouter.delete(SECURITY_ROUTES.DEVICE_BY_ID,
    refreshTokenGuard,
    sessionsController.deleteSessionByDeviceIdHandler
)