import  { Types,Schema, model, HydratedDocument } from 'mongoose';

export type RateLimitDb = {
  ip: string;
  url: string;
  date: Date;
};

export type RateLimitDocument = HydratedDocument<RateLimitDb>

const rateLimotShema = new Schema<RateLimitDb>({
    ip: { type: String, required: true },
    url: { type: String, required: true },
    date: { type: Date, required: true },
})

export const RateLimitModel = model<RateLimitDb>('RateLimit', rateLimotShema)