import { injectable } from 'inversify';

import { CommentsServices } from "../application/comment.servise";
import { Response } from 'express';
import { CommentsQueryRepository } from "../repository/comment.query.repository";
import { RequestWithParams,RequsetWithParamsAndBodyAndUserId,RequestWithParamsAndUserId } from "../../core/types/request_types";
import { CommentViewModel } from "../dto/comment.view.model";
import { CommentInputDto } from "../dto/comment.input.dto";
import { HttpStatus } from "../../core/types/http-statuses";
import { errorsHandler } from "../../core/exceptions/errors-handler";
import { IdType } from "../../core/types/id";

@injectable()
export class CommentsController {
    constructor(
        private readonly commentsQueryRepository: CommentsQueryRepository,
        private readonly commentsService: CommentsServices
    ){ }

    getCommentHandler = async(
        req: RequestWithParams<{id:string}>,
        res: Response<CommentViewModel>
    )=>{
        try{
            const foundComment = await this.commentsQueryRepository.findById(req.params.id)
            res.status(HttpStatus.Ok).send(foundComment)
        }catch (e: unknown) {
            errorsHandler(e, res);
          }
    }

    updateCommentHandler=async(req:RequsetWithParamsAndBodyAndUserId<{id:string}, CommentInputDto, IdType>, res: Response) =>{
       try{
        const commentId = req.params.id
        const content = req.body.content
        if (!req.user) {
                res.sendStatus(HttpStatus.Unauthorized);
                return;
        }        
        const userId = req.user.id
        await this.commentsService.updateOne(commentId, content, userId)
         res.sendStatus(HttpStatus.NoContent);
       }catch (e: unknown) {
               errorsHandler(e, res);
           }
    
    }

    deleteCommentHandler= async (
        req: RequestWithParamsAndUserId<{id:string}, IdType>, 
        res: Response,
    )=>{
        console.log("=== DELETE HANDLER ===");
        console.log("req.headers.authorization:", req.headers.authorization);
        console.log("req.user:", req.user);
        console.log("======================");
        try {
            if (!req.user) {
                res.sendStatus(HttpStatus.Unauthorized);
                return;
        }        
        const userId = req.user.id
    
            await this.commentsService.deleteOne(req.params.id, userId)
            res.sendStatus(HttpStatus.NoContent);
        } catch (e:unknown){
            errorsHandler(e,res)
        }
    }

}