import { injectable } from 'inversify';
import { ForbiddenException } from "../../core/exceptions/forbidden-exeption";
import { NotFoundException } from "../../core/exceptions/not-found.exception";
import { UserServices } from "../../users/application/user.service";
import { CommentsRepository } from "../repository/comments.repository";
import { mapCommentInputDtoToComment } from "../utils/mappers/map-comment-input-dto-tocomment.util";
import { PostRepository } from "../../posts/repository/post.repository";

@injectable()
export class CommentsServices  {
    constructor(private readonly commentRepository:CommentsRepository,
                private readonly postRepository:PostRepository,
                private readonly userService: UserServices){}
    
    async createComment(postId: string, content:string, userId: string):Promise<string>{
        const currentUser = await this.userService.findByid(userId)
        if (!currentUser){
            throw new NotFoundException('User not found')
        }
        await this.postRepository.finfByIdOrThrow(postId)
        const mappedtoBdModelComment = mapCommentInputDtoToComment(content, currentUser, postId)
        const createdCommentId = await this.commentRepository.createComment(mappedtoBdModelComment)
        return createdCommentId
    }

    async updateOne(commentId:string, content:string, userId: string):Promise<void>{
        const comment = await this.commentRepository.findByIdOrFail(commentId);
        if (comment.commentatorInfo.userId !== userId) {
            throw new ForbiddenException('You can update only your comments')
        }
        await this.commentRepository.updateOne(commentId, content)
    }

    async deleteOne(commentId: string, userId: string): Promise<void> {
        const comment = await this.commentRepository.findByIdOrFail(commentId);
    
        if (comment.commentatorInfo.userId !== userId) {
            throw new ForbiddenException('You can delete only your comments')
        }
            await this.commentRepository.deleteOne(commentId);
                
             }
}