import { injectable } from 'inversify';
import { QueryFilter } from 'mongoose';
import { PostModel, Post } from '../domain/post.entity';
import { PostQueryInput } from "../routes/input/post-query.input";
import { mapToPostViewModel } from "../utils/mappers/map-to-post-view-model.util";
import { PostViewModel } from "../dto/post.view.model";
import { NotFoundException } from "../../core/exceptions/not-found.exception";
import { LikeStatus } from '../../likes/domain/likes.entity';
import { LikeModel } from '../../likes/domain/likes.entity';

@injectable()
export class PostQueryRepository {


   async findMany(
   queryDto: PostQueryInput,
   params?: { blogId?: string; userId?: string }
): Promise<{ mappedPosts: PostViewModel[]; totalCount: number }> {
   const { pageNumber, pageSize, sortBy, sortDirection } = queryDto;
   const { blogId, userId } = params ?? {};

   const filter: QueryFilter<Post> = {};
   if (blogId) {
      filter.blogId = blogId;
   }

   const skip = (pageNumber - 1) * pageSize;

   const [items, totalCount] = await Promise.all([
      PostModel.find(filter)
         .sort({ [sortBy]: sortDirection })
         .skip(skip)
         .limit(pageSize)
         .lean(),
      PostModel.countDocuments(filter),
   ]);

   const likesMap = new Map<string, LikeStatus>();

   if (userId && items.length > 0) {
      const postIds = items.map((post) => post._id.toString());
      const likes = await LikeModel.find({
         userId,
         parentId: { $in: postIds },
      }).lean();

      for (const like of likes) {
         likesMap.set(like.parentId, like.myStatus);
      }
   }

   const mappedPosts = items.map((post) =>
      mapToPostViewModel(
         post,
         likesMap.get(post._id.toString()) ?? LikeStatus.None
      )
   );

   return { mappedPosts, totalCount };
}

   async findById(parentId: string, userId?: string): Promise<PostViewModel> {
    const foundPost = await PostModel.findOne({ _id: parentId });
    if (!foundPost) {
        throw new NotFoundException('Post not found');
    }

    let myStatus = LikeStatus.None;
    if (userId) {
        const like = await LikeModel.findOne({ userId, parentId }).lean();
        if (like) {
            myStatus = like.myStatus;
        }
    }

    return mapToPostViewModel(foundPost, myStatus);
}

   async findByIdOrFail(id: string): Promise<PostViewModel> {
      const foundPost = await this.findById(id);

      if (!foundPost) {
         throw new NotFoundException('Post not found');
      }


      return foundPost;
   }
}