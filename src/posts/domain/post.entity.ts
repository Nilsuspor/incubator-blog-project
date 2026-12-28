import mongoose, { HydratedDocument } from "mongoose";

export type NewestLike = {
  addedAt: string;
  userId: string;
  login: string;
};

export type ExtendedLikesInfo = {
  likesCount: number;
  dislikesCount: number;
  newestLikes: NewestLike[];
};

export type Post = {
  title: string;
  shortDescription: string;
  content: string;
  blogId: string;
  blogName: string;
  createdAt: string;
  extendedLikesInfo: ExtendedLikesInfo;
};

export type PostDocument = HydratedDocument<Post>;

const NewestLikeSchema = new mongoose.Schema<NewestLike>(
  {
    addedAt: { type: String, required: true },
    userId: { type: String, required: true },
    login: { type: String, required: true },
  },
  { _id: false }
);

const ExtendedLikesInfoSchema = new mongoose.Schema<ExtendedLikesInfo>(
  {
    likesCount: { type: Number, required: true, default: 0 },
    dislikesCount: { type: Number, required: true, default: 0 },
    newestLikes: { type: [NewestLikeSchema], required: true, default: [] },
  },
  { _id: false }
);

const postSchema = new mongoose.Schema<Post>(
  {
    title: { type: String, required: true },
    shortDescription: { type: String, required: true },
    content: { type: String, required: true },
    blogId: { type: String, required: true },
    blogName: { type: String, required: true },
    createdAt: { type: String, required: true },
    extendedLikesInfo: {
      type: ExtendedLikesInfoSchema,
      required: true,
      default: () => ({
        likesCount: 0,
        dislikesCount: 0,
        newestLikes: [],
      }),
    },
  },
  { versionKey: false }
);

export const PostModel = mongoose.model<Post>("Post", postSchema);