import { injectable } from 'inversify';
import { QueryFilter } from 'mongoose';
import { CommentModel, Comment } from '../domain/coments.entity';
import { CommentViewModel } from "../dto/comment.view.model";
import { mapToCommentViewModel } from "../utils/mappers/map-comment-to-view-model";
import { CommentQueryInput } from "../dto/input/comment-querry.input";

import { NotFoundException } from "../../core/exceptions/not-found.exception";

@injectable()
export class CommentsQueryRepository  {
    async findById(id: string):Promise<CommentViewModel>{
        const foundComment = await CommentModel.findOne({_id:id})
        if (!foundComment){
            throw new NotFoundException('Comment not found')
        }
        return mapToCommentViewModel(foundComment)
    }

    async findMany(queryDto:CommentQueryInput, postId:string):Promise<{mappedComments:CommentViewModel[]; totalCount:number}>{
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

     
         const mappedComments = items.map(comment => mapToCommentViewModel(comment))
                 return { mappedComments, totalCount };   
    }
}