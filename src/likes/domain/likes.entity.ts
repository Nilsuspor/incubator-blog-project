import mongoose from "mongoose";

export enum LikeStatus {
  None = 'None',
  Like = 'Like',
  Dislike = 'Dislike',
}

export type Likes = {
  myStatus: LikeStatus;
  userId: string;
  commentId: string;
};

const LikeSchema = new mongoose.Schema<Likes>({
  myStatus: {
    type: String,
    enum: Object.values(LikeStatus), 
    required: true,
    default: LikeStatus.None,
  },
  userId: { type: String, required: true },
  commentId: { type: String, required: true },
  
},
{ versionKey: false }
);

export const LikeModel = mongoose.model<Likes>('Like', LikeSchema);