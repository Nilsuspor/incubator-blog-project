import { injectable } from 'inversify';
import { QueryFilter, Types } from 'mongoose';
import { PostModel, Post } from '../domain/post.entity';
import { PostQueryInput } from "../routes/input/post-query.input";
import { mapToPostViewModel } from "../utils/mappers/map-to-post-view-model.util";
import { PostViewModel } from "../dto/post.view.model";
import { NotFoundException } from "../../core/exceptions/not-found.exception";

@injectable()
export class PostQueryRepository {


   async findMany(queryDto: PostQueryInput, blogId?: string): Promise<{ mappedPosts: PostViewModel[]; totalCount: number }> {
      const {
         pageNumber,
         pageSize,
         sortBy,
         sortDirection,
      } = queryDto
      const filter: QueryFilter<Post> = {};
      if (blogId) {
         filter.blogId = blogId;
      }

      const skip = (pageNumber - 1) * pageSize;


      const [items, totalCount] = await Promise.all([
         PostModel.find(filter)
            .sort({ [sortBy]: sortDirection })
            .skip(skip).limit(pageSize)
            .lean(),
         PostModel.countDocuments(filter)
      ]);

      const mappedPosts = items.map(post => mapToPostViewModel(post))
      return { mappedPosts, totalCount };

   }

   async findById(id: string): Promise<PostViewModel | null> {
      const foundPost = await PostModel.findOne({ _id: id })
      if (!foundPost) {
         return null
      }
      return mapToPostViewModel(foundPost)
   }

   async findByIdOrFail(id: string): Promise<PostViewModel> {
      const foundPost = await this.findById(id);

      if (!foundPost) {
         throw new NotFoundException('Post not found');
      }

      return foundPost;
   }
}