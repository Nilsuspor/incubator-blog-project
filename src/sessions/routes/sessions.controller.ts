import { injectable } from "inversify";
import { SessionServices } from "../application/sessions.service";
import { SessionQueryRepository } from "../repository/session.query.repository";
import { Response, Request } from "express";
import { SessionViewModel } from "../dto/out/session.view.model";
import { HttpStatus } from "../../core/types/http-statuses";
import { errorsHandler } from "../../core/exceptions/errors-handler";
import { resultCodeToHttpException } from "../../core/result/resulstCodeToHttpException";
import { RequestWithParams } from "../../core/types/request_types";
import { ResultStatus } from "../../core/result/resultCode";

@injectable()
export class SessionsController {
    constructor (
        private readonly sessionsService: SessionServices,
        private readonly sessionsQueryRepository: SessionQueryRepository
    ){}

    getActiveSessionsHandler = async(
    req: Request,
    res: Response<SessionViewModel[]>    
)=> {
try {
    const userId = req.user?.id;
     if (!userId) {
    res.sendStatus(HttpStatus.Unauthorized);
    return;
  }
    const activeSessions = await this.sessionsQueryRepository.findSessions(userId)
    res.status(HttpStatus.Ok).send(activeSessions)
}catch (e:unknown){
    errorsHandler(e, res)
}   
}

deleteOtherSessionsHandler = async(
    req:Request,
    res:Response
)=>{
    try{
        const userId = req.user?.id
        const deviceId = req.deviceId
        if (!userId|| !deviceId) {
            res.sendStatus(HttpStatus.Unauthorized);
            return;
          }
          await this.sessionsService.deleteOtherSessions(userId,deviceId)
          res.sendStatus(HttpStatus.NoContent)
    }catch (e:unknown){
        errorsHandler(e, res)
    }
}
deleteSessionByDeviceIdHandler = async(
    req: RequestWithParams<{deviceId:string}>,
    res: Response
)=>{
    try {
        const userId = req.user?.id
        const deviceId = req.params.deviceId

        if (!userId) {
            res.sendStatus(HttpStatus.Unauthorized);
        return;
    }
       const deleteResult = await this.sessionsService.deleteSessionByDeviceId(userId, deviceId);

    if (deleteResult.status !== ResultStatus.Success) {
     res.sendStatus(resultCodeToHttpException(deleteResult.status));
    return;
    }

    res.sendStatus(HttpStatus.NoContent);
    }catch (e:unknown){
        errorsHandler(e, res)
    }

}
}