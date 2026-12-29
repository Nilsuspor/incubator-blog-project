import { injectable } from "inversify";
import { PostService } from "../application/post.servise";
import { PostQueryRepository } from "../repository/post.query.repository";
import { RequestWithQuery, RequestWithParams, RequestWithBody, RequestWithParamsAndBody, RequestWithParamsAndQuery, RequsetWithParamsAndBodyAndUserId, RequestWithParamsAndQueryAndUserId, RequestWithParamsAndUserId, RequestWithQueryAndUserId } from "../../core/types/request_types";
import { Response } from "express"
import { PostViewModel } from "../dto/post.view.model";
import { HttpStatus } from "../../core/types/http-statuses";
import { errorsHandler } from "../../core/exceptions/errors-handler";
import { PostQueryInput } from "./input/post-query.input";
import { buildPostPagination } from "./output/post-list-paginated.uotput";
import { PostInputDto } from "../dto/post.input.dto";
import { CommentsServices } from "../../comments/application/comment.servise";
import { CommentsQueryRepository } from "../../comments/repository/comment.query.repository";
import { CommentQueryInput } from "../../comments/dto/input/comment-querry.input";
import { buildCommentPagination } from "../../comments/routs/output/comment-list-pagination-output";
import { CommentInputDto } from "../../comments/dto/comment.input.dto";
import { CommentViewModel } from "../../comments/dto/comment.view.model";
import { IdType } from "../../core/types/id";
import { LikeStatus } from "../../likes/domain/likes.entity";
import { LikesService } from "../../likes/application/like.service";
import { ResultStatus } from "../../core/result/resultCode";


@injectable()
export class PostController {
    constructor(
        private readonly postServise: PostService,
        private readonly postQueryRepository: PostQueryRepository,
        private readonly commentService: CommentsServices,
        private readonly commentQueryRepository: CommentsQueryRepository,
        private readonly likesService: LikesService
    ) { }


    getPostHandler = async (
        req: RequestWithParamsAndUserId<{ id: string }, IdType>,
        res: Response<PostViewModel>) => {
        try {
             const parentId = req.params.id;
            const userId = req.user?.id;

            const foundPost = await this.postQueryRepository.findById(parentId,userId)
            res.status(HttpStatus.Ok).send(foundPost);

        } catch (e: unknown) {
            errorsHandler(e, res);
        }
    }

    getPostListHandler = async (req: RequestWithQueryAndUserId<PostQueryInput, IdType>, res: Response) => {
        try {
            const queryInput = req.query;
            const userId = req.user?.id;
            const { mappedPosts, totalCount } = await this.postQueryRepository.findMany(
    queryInput,
    { userId }
);

            const response = buildPostPagination(
                mappedPosts,
                totalCount,
                queryInput.pageNumber,
                queryInput.pageSize
            )
            res.status(HttpStatus.Ok).send(response)
        } catch (e: unknown) {
            errorsHandler(e, res);

        }
    }

    createPostHandler = async (req: RequestWithBody<PostInputDto>,
        res: Response<PostViewModel>) => {
        try {
            const blogId = req.body.blogId;
            const newPostId = await this.postServise.createPostService(blogId, req.body);
            const postViewModel = await this.postQueryRepository.findByIdOrFail(newPostId);
            res.status(HttpStatus.Created).send(postViewModel);
        } catch (e: unknown) {
            errorsHandler(e, res);
        }
    }

    updatePostHandler = async (req: RequestWithParamsAndBody<{ id: string }, PostInputDto>, res: Response) => {
        try {
            await this.postServise.updateOne(req.params.id, req.body);
            res.sendStatus(HttpStatus.NoContent);
        } catch (e: unknown) {
            errorsHandler(e, res);
        }
    }

    deletePostHandler = async (
        req: RequestWithParams<{ id: string }>,
        res: Response,
    ) => {
        try {
            await this.postServise.deleteOne(req.params.id);
            res.sendStatus(HttpStatus.NoContent);
        } catch (e: unknown) {
            errorsHandler(e, res);
        }
    }

    getCommentsByPostIdHandler = async (
        req: RequestWithParamsAndQueryAndUserId<{ id: string }, CommentQueryInput, IdType>,
        res: Response
    ) => {
        try {

            const postId = req.params.id;
            const userId = req.user?.id;

            await this.postQueryRepository.findByIdOrFail(postId);
            const queryInput = req.query;

            const { mappedComments, totalCount } =
                await this.commentQueryRepository.findMany(queryInput, postId, userId);

            const response = buildCommentPagination(
                mappedComments,
                totalCount,
                queryInput.pageNumber,
                queryInput.pageSize
            );

            res.status(HttpStatus.Ok).send(response);
        } catch (e: unknown) {
            errorsHandler(e, res);
        }
    };

    createCommentForPostHandler = async (req: RequsetWithParamsAndBodyAndUserId<{ id: string }, CommentInputDto, IdType>,
        res: Response<CommentViewModel>
    ) => {
        try {
            const postId = req.params.id;
            const content = req.body.content;
            if (!req.user) {
                res.sendStatus(HttpStatus.BadRequest);
                return;
            }
            const userId = req.user.id;

            const newCommentId = await this.commentService.createComment(postId, content, userId)
            const newComment = await this.commentQueryRepository.findById(newCommentId)
            if (!newComment) {

                res.sendStatus(HttpStatus.NotFound)
                return;
            }
            res.status(HttpStatus.Created).send(newComment)
        } catch (e: unknown) {
            errorsHandler(e, res);
        }
    }

    setLikeHandler = async (
        req: RequsetWithParamsAndBodyAndUserId<{ id: string }, { likeStatus: LikeStatus }, IdType>,
        res: Response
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

            const result = await this.likesService.setLikeForPost(likeDto);
            if (result.status !== ResultStatus.Success) {
                res.sendStatus(HttpStatus.NotFound);
                return;
            }
            res.sendStatus(HttpStatus.NoContent);
        } catch (e: unknown) {
            errorsHandler(e, res);
        }
    }

}