import  { Types,Schema, model, HydratedDocument } from 'mongoose';

export type EmailConfirmation = {
  confirmationCode: string;
  expirationDate: Date;
  isConfirmed: boolean;
};

export type User = {
  login: string;
  email: string;
  passwordHash: string;
  createdAt: string;
  emailConfirmation: EmailConfirmation;
};

export type UserDocument = HydratedDocument<User>;

const emailConfirmationSchema = new Schema<EmailConfirmation>(
  {
    confirmationCode: { type: String, required: true },
    expirationDate: { type: Date, required: true },
    isConfirmed: { type: Boolean, required: true, default: false },
  },
  { _id: false }, 
);

export type UserWithId = User & { _id: Types.ObjectId }


const userSchema = new Schema<User>({
  login: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  createdAt: { type: String, required: true },
  emailConfirmation: { type: emailConfirmationSchema, required: true },
});

export const UserModel = model<User>('User', userSchema);