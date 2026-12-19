import  { Types, Schema, model, HydratedDocument } from 'mongoose';

export type SessionDb = {
  userId: string;
  deviceId: string;
  ip: string;
  title: string;          
  lastActiveDate: string; 
  expiresAt: Date;     
};

export type SessionDocument = HydratedDocument<SessionDb>

export type SessionWithId = SessionDb & { _id: Types.ObjectId }

const sessionSchema = new Schema<SessionDb>(
    {
         userId: { type: String, required: true },
          deviceId: { type: String, required: true },
           ip: { type: String, required: true },
            title: { type: String, required: true },
             lastActiveDate: { type: String, required: true },
             expiresAt: { type: Date, required: true },

}
)

export const SessionModel = model<SessionDb>('Session', sessionSchema)