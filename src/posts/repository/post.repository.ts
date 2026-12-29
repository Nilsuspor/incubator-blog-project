import { injectable } from 'inversify';
import { PostModel, Post } from '../domain/post.entity';
import { NotFoundException } from "../../core/exceptions/not-found.exception";
import { NewestLike } from '../domain/post.entity';

@injectable()
export class PostRepository {
    async createPost(newPost: Post): Promise<string> {
        const createdPost = await PostModel.create(newPost);
        return createdPost._id.toString();

    }

    async updatePost(id: string, post: Omit<Post, 'createdAt'>): Promise<boolean> {
        const updateResult = await PostModel.updateOne(
            { _id: id },
            { $set: post }
        )
        return updateResult.matchedCount > 0
    }

    async deleteOne(id: string): Promise<boolean> {
        const deleteResult = await PostModel.deleteOne({
            _id:id,
        });
        return deleteResult.deletedCount > 0;
    }

    async deletePostsByBlogId(blogId: string) {
        await PostModel.deleteMany({ blogId })
        return
    }

    async findById(id: string): Promise<Post | null> {
        const foundPost = await PostModel.findOne({ _id: id }).lean()
        if (!foundPost) {
            return null
        }
        return (foundPost)
    }

    async finfByIdOrThrow(id: string) {
        const result = await this.findById(id)

        if (!result) {
            throw new NotFoundException('not found')
        }
    }

    async updateLikes(parentId:string, newLikeDelta:number, newDislilkeDelta:number, newestLikes:NewestLike[]):Promise<boolean>{
          const updateResult =  await PostModel.updateOne(
      { _id: parentId },
      { 
        $inc: { 'extendedLikesInfo.likesCount': newLikeDelta, 
            'extendedLikesInfo.dislikesCount': newDislilkeDelta}, 
        $set:{'extendedLikesInfo.newestLikes': newestLikes}})
            return updateResult.matchedCount>0
        }        
}