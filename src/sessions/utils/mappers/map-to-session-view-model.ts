
import { SessionWithId } from "../../domain/sessions.entity";
import { SessionViewModel } from "../../dto/out/session.view.model";

export function mapToSessionViewModel(session:SessionWithId):SessionViewModel{
    return{
        ip: session.ip,
        title:session.title,
        lastActiveDate:session.lastActiveDate,
        deviceId:session.deviceId
    }
}