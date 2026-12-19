import { injectable } from 'inversify';
import { PasswordRecoveryModel, PasswordRecovery } from '../domain/password-recovery.entity';


@injectable()
export class AuthRepository{
    async saveRecoveryCode(recoveryData:PasswordRecovery):Promise<void>{
        await PasswordRecoveryModel.replaceOne({userId:recoveryData.userId}, recoveryData,{ upsert: true })
    }
      
    async findByRecoveryCode(code:string):Promise< PasswordRecovery|null>{
        const foundCode = await PasswordRecoveryModel.findOne({recoveryCode:code})
        return  foundCode

    }

    async deleteRecoveryCodeByUserId(userId:string):Promise<void>{
        await PasswordRecoveryModel.deleteOne({userId:userId})
    }

}

  