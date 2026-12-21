import { injectable } from 'inversify';
import { CommentModel } from '../domain/coments.entity';
import { Comment } from '../domain/coments.entity';
import { NotFoundException } from "../../core/exceptions/not-found.exception";

@injectable()
export class CommentsRepository  {
    async createComment(newComment: Comment):Promise<string>{
        const createdComment = await CommentModel.create(newComment)
        return createdComment._id.toString();
    }

    async deleteOne(id:string):Promise<boolean>{
        const deleteResult = await CommentModel.deleteOne({
            _id:id,
        }) 
        return deleteResult.deletedCount > 0;
    }

    async updateOne(id:string, content:string):Promise<boolean>{
        const updateResult = await CommentModel.updateOne(
            {_id:id},
            { $set: { content: content } }
        )
        return updateResult.matchedCount>0
    }

     async findByIdOrFail(id: string):Promise<Comment>{
            const foundComment = await CommentModel.findOne({_id:id})
            if (!foundComment){
                throw new NotFoundException('Comment not found');
            }
            return foundComment
        }
    
    async updateLikes(commentId:string, newLikeData:number, newDisliledata:number):Promise<boolean>{
        await CommentModel.updateOne(
  { _id: commentId },
  { $inc: { 'likesInfo.likesCount': newLikeData, 'likesInfo.dislikesCount': newDisliledata } }
);
        return true
    }    
}