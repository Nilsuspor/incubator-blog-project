import { injectable } from 'inversify';
import { CommentsServices } from "../application/comment.servise";
import { Response } from 'express';
import { CommentsQueryRepository } from "../repository/comment.query.repository";
import { RequsetWithParamsAndBodyAndUserId, RequestWithParamsAndUserId } from "../../core/types/request_types";
import { CommentViewModel } from "../dto/comment.view.model";
import { CommentInputDto } from "../dto/comment.input.dto";
import { HttpStatus } from "../../core/types/http-statuses";
import { errorsHandler } from "../../core/exceptions/errors-handler";
import { IdType } from "../../core/types/id";
import { LikesService } from '../../likes/application/like.service';
import { LikeStatus } from '../../likes/domain/likes.entity';

@injectable()
export class CommentsController {
    constructor(
        private readonly commentsQueryRepository: CommentsQueryRepository,
        private readonly commentsService: CommentsServices,
        private readonly likesService: LikesService
    ) { }

    getCommentHandler = async (
        req: RequestWithParamsAndUserId<{ id: string }, IdType>,
        res: Response<CommentViewModel>
    ) => {
        try {
            const parentId = req.params.id;
            const userId = req.user?.id;

            const foundComment = await this.commentsQueryRepository.findById(
                parentId,
                userId
            );

            res.status(HttpStatus.Ok).send(foundComment);
        } catch (e: unknown) {
            errorsHandler(e, res);
        }
    }

    updateCommentHandler = async (req: RequsetWithParamsAndBodyAndUserId<{ id: string }, CommentInputDto, IdType>, res: Response) => {
        try {
            const parentId = req.params.id
            const content = req.body.content
            if (!req.user) {
                res.sendStatus(HttpStatus.Unauthorized);
                return;
            }
            const userId = req.user.id
            await this.commentsService.updateOne(parentId, content, userId)
            res.sendStatus(HttpStatus.NoContent);
        } catch (e: unknown) {
            errorsHandler(e, res);
        }
    }

    deleteCommentHandler = async (
        req: RequestWithParamsAndUserId<{ id: string }, IdType>,
        res: Response,
    ) => {

        try {
            if (!req.user) {
                res.sendStatus(HttpStatus.Unauthorized);
                return;
            }
            const userId = req.user.id

            await this.commentsService.deleteOne(req.params.id, userId)
            res.sendStatus(HttpStatus.NoContent);
        } catch (e: unknown) {
            errorsHandler(e, res)
        }
    }

    setLikeHandler = async (
        req: RequsetWithParamsAndBodyAndUserId<{ id: string }, { likeStatus: LikeStatus }, IdType>, res: Response
    ) => {
        try {
            const parentId = req.params.id
            const myStatus = req.body.likeStatus
            if (!req.user) {
                res.sendStatus(HttpStatus.Unauthorized);
                return;
            }
            const userId = req.user.id
            const likeDto = {
                parentId: parentId,
                userId: userId,
                myStatus: myStatus
            }

            await this.likesService.setLikeforComment(likeDto)
            res.sendStatus(HttpStatus.NoContent)
        } catch (e: unknown) {
            errorsHandler(e, res);
        }
    }

}