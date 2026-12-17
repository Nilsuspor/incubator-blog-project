import { injectable } from 'inversify';
import { WithId } from "mongodb";
import { passwordRecoveryCollection } from "../../db/collections";
import { PasswordRecovery } from "../types/refreshPasswordDB";

@injectable()
export class AuthRepository{
    async saveRecoveryCode(recoveryData:PasswordRecovery):Promise<void>{
        await passwordRecoveryCollection.replaceOne({userId:recoveryData.userId}, recoveryData,{ upsert: true })
    }
      
    async findByRecoveryCode(code:string):Promise< WithId<PasswordRecovery>|null>{
        const foundCode = await passwordRecoveryCollection.findOne({recoveryCode:code})
        return  foundCode

    }

    async deleteRecoveryCodeByUserId(userId:string):Promise<void>{
        await passwordRecoveryCollection.deleteOne({userId:userId})
    }

}

  