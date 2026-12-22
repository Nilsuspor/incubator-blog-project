import { injectable } from 'inversify';
import { QueryFilter } from 'mongoose';
import { CommentModel, Comment } from '../domain/coments.entity';
import { CommentViewModel } from "../dto/comment.view.model";
import { mapToCommentViewModel } from "../utils/mappers/map-comment-to-view-model";
import { CommentQueryInput } from "../dto/input/comment-querry.input";
import { LikeModel, LikeStatus } from '../../likes/domain/likes.entity';
import { NotFoundException } from "../../core/exceptions/not-found.exception";


@injectable()
export class CommentsQueryRepository  {
    async findById(commentId: string, userId?:string):Promise<CommentViewModel>{
        const foundComment = await CommentModel.findOne({_id:commentId})
        if (!foundComment){
            throw new NotFoundException('Comment not found')
        }
        let myStatus = LikeStatus.None;

        if (userId) {
          const like = await LikeModel.findOne({ userId, commentId });
         if (like) {
          myStatus = like.myStatus;
    }
  }

        return mapToCommentViewModel(foundComment, myStatus)
    }

    async findMany(queryDto:CommentQueryInput, postId:string, userId?:string):Promise<{mappedComments:CommentViewModel[]; totalCount:number}>{
         const {
      pageNumber,
      pageSize,
      sortBy,
      sortDirection,
     } = queryDto
     const filter: QueryFilter<Comment> = {"postId":postId};   
     
     const skip = (pageNumber - 1) * pageSize;

     const [items, totalCount] = await Promise.all([
                      CommentModel.find(filter)
                      .sort({[sortBy]: sortDirection})
                      .skip(skip).limit(pageSize)
                      .lean(), 
                      CommentModel.countDocuments(filter)
                  ] );

    if (!userId || items.length === 0) {
  const mappedComments = items.map((comment) =>
    mapToCommentViewModel(comment, LikeStatus.None)
  );
  return { mappedComments, totalCount };
}

const commentIds = items.map((comment) => comment._id.toString());

const likes = await LikeModel.find({
  userId,
  commentId: { $in: commentIds },
}).lean();

const mappedComments = items.map((comment) => {
  const foundLike = likes.find(
    (like) => like.commentId.toString() === comment._id.toString()
  );

  const myStatus = foundLike ? foundLike.myStatus : LikeStatus.None;

  return mapToCommentViewModel(comment, myStatus);
});

return { mappedComments, totalCount };
    }
}