import mongoose from "mongoose";

export enum LikeStatus {
  None = 'None',
  Like = 'Like',
  Dislike = 'Dislike',
}

export type Like = {
  parentId: string;
  userId: string;
  login?: string;
  myStatus: LikeStatus;
  addedAt: string;
};

const LikeSchema = new mongoose.Schema<Like>(
  {
    myStatus: {
      type: String,
      enum: Object.values(LikeStatus),
      required: true,
      default: LikeStatus.None,
    },
    login: { type: String },
    addedAt: {
      type: String,
      required: true,
      default: () => new Date().toISOString(),
    },
    userId: { type: String, required: true },
    parentId: { type: String, required: true },
  },
  { versionKey: false }
);

LikeSchema.index({ parentId: 1, userId: 1 }, { unique: true });

export const LikeModel = mongoose.model<Like>('Like', LikeSchema);