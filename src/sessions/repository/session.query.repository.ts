import { injectable } from 'inversify';
import { SessionModel } from '../domain/sessions.entity';
import { SessionViewModel } from "../dto/out/session.view.model"
import { mapToSessionViewModel } from "../utils/mappers/map-to-session-view-model";

@injectable()
export class SessionQueryRepository  {
    async findSessions(userId:string):Promise<SessionViewModel[]>{

        const userSessions = await SessionModel.find({ userId: userId }).lean();

        return userSessions.map(session=>mapToSessionViewModel(session))
    }
  
}