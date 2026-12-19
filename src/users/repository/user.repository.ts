import { injectable } from 'inversify';
import { UserModel, User, UserWithId } from '../domain/user.entity';


@injectable()
export class UserRepository  {

    async create(newUser: User):Promise<string>{
        const createdUser = await UserModel.create(newUser)  
        return createdUser._id.toString()
    }

    async deleteById(id: string):Promise<boolean>{
      const deleteResult = await UserModel.deleteOne({ _id: id})
      return deleteResult.deletedCount > 0;
    }

    async findByLoginOrEmail(login:string, email:string,):Promise<UserWithId|null>{
        const foundUser = await UserModel.findOne({
      $or: [{ email: email }, { login: login }],
    }).lean()
        return foundUser
    }

    async findById(id:string):Promise<UserWithId|null>{
        const foundUser = await UserModel.findOne({_id: id}).lean()
        
        return foundUser
    }

    async findByConfirmationCode(code:string):Promise<UserWithId|null>{
        const foundUser = await UserModel.findOne({
            'emailConfirmation.confirmationCode': code
        }).lean()
        return foundUser
    }

    async activateUser(id:string):Promise<boolean>{
        const updateResult = await UserModel.updateOne({_id: id},{ $set:{ 'emailConfirmation.isConfirmed': true}})
    
        return updateResult.modifiedCount>0
    }

       async refreshCode(email:string, code: string, expDate: Date):Promise<boolean>{
        const refreshCodeResult = await UserModel.updateOne({email:email},{$set:{'emailConfirmation.confirmationCode': code, 
            'emailConfirmation.expirationDate':expDate}})
    
      return refreshCodeResult.modifiedCount>0
    }

    async updatePasswordHash(id:string, newPasswordHash:string):Promise<boolean>{
        const updateResult = await UserModel.updateOne({_id:id}, {$set:{passwordHash:newPasswordHash}})
        
        return updateResult.matchedCount>0
    }
}