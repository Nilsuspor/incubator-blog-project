import { injectable } from 'inversify';
import { Result } from "../../core/result/result.type"
import { SessionRepository } from "../repository/session.repository"
import { ResultStatus } from "../../core/result/resultCode"

@injectable()
export class SessionServices {
  constructor(
    private readonly sessionRepository:SessionRepository 
  ){}

    async deleteOtherSessions(
        userId:string,
        deviceId:string
    ): Promise<Result<null>>{
    await this.sessionRepository.deleteOtherSessions(userId, deviceId)
      return {
         status: ResultStatus.Success,
         data: null,
         extensions: [],
       };   
    }


    async deleteSessionByDeviceId(userId: string, deviceId: string): Promise<Result<null>> {
  const foundSession = await this.sessionRepository.findByDeviceId(deviceId);

  if (!foundSession) {
    return {
      status: ResultStatus.NotFound,
      data: null,
      extensions: [],
    };
  }

  if (foundSession.userId !== userId) {
    return {
      status: ResultStatus.Forbidden,
      data: null,
      extensions: [],
    };
  }

  await this.sessionRepository.deleteByDeviceId(deviceId, userId);

  return {
    status: ResultStatus.Success,
    data: null,
    extensions: [],
  };
}

}
