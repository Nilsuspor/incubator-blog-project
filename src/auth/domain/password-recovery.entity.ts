import mongoose from "mongoose"

export type PasswordRecovery = {
    userId:string,
    recoveryCode:string,
    expirationDate:Date,
}


const passwordRecoverySchema = new mongoose.Schema<PasswordRecovery>({
    userId: {type:String, required: true},
    recoveryCode: {type:String, required: true},
    expirationDate: {type:Date, required: true},
}
)

export const PasswordRecoveryModel = mongoose.model<PasswordRecovery>('PasswordRecovery', passwordRecoverySchema)