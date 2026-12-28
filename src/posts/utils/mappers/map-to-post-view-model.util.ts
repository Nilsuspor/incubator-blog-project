import { Types } from "mongoose";
import { Post } from "../../domain/post.entity";
import { PostViewModel } from "../../dto/post.view.model";
import { LikeStatus } from "../../../likes/domain/likes.entity";

export function mapToPostViewModel(
  post: Post & { _id: Types.ObjectId },
  myStatus: LikeStatus = LikeStatus.None
): PostViewModel {
  return {
    id: post._id.toString(),
    title: post.title,
    shortDescription: post.shortDescription,
    content: post.content,
    blogId: post.blogId,
    blogName: post.blogName,
    createdAt: post.createdAt,
    extendedLikesInfo: {
      likesCount: post.extendedLikesInfo.likesCount,
      dislikesCount: post.extendedLikesInfo.dislikesCount,
      myStatus,
      newestLikes: post.extendedLikesInfo.newestLikes.map((like) => ({
        addedAt: like.addedAt,
        userId: like.userId,
        login: like.login,
      })),
    },
  };
}