import { PostService } from "../application/post.servise";
import { PostQueryRepository } from "../repository/post.query.repository";
import { RequestWithQuery, RequestWithParams, RequestWithBody, RequestWithParamsAndBody } from "../../core/types/request_types";
import { Response } from "express"
import { PostViewModel } from "../dto/post.view.model";
import { HttpStatus } from "../../core/types/http-statuses";
import { errorsHandler } from "../../core/exceptions/errors-handler";
import { PostQueryInput } from "./input/post-query.input";
import { buildPostPagination } from "./output/post-list-paginated.uotput";
import { PostInputDto } from "../dto/post.input.dto";

export class PostController {
    constructor(
        private readonly postServise: PostService,
        private readonly postQueryRepository: PostQueryRepository
    ) { }


    getPostHandler = async (
        req: RequestWithParams<{ id: string }>,
        res: Response<PostViewModel>) => {
        try {
            const foundPost = await this.postQueryRepository.findByIdOrFail(req.params.id)
            res.status(HttpStatus.Ok).send(foundPost);

        } catch (e: unknown) {
            errorsHandler(e, res);
        }
    }

    getPostListHandler = async (req: RequestWithQuery<PostQueryInput>, res: Response) => {
        try {
            const queryInput = req.query;
            const { mappedPosts, totalCount } = await this.postQueryRepository.findMany(queryInput)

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

    deletePostHandler = async(
  req: RequestWithParams<{ id: string }>,
  res: Response,
) =>{
  try {
    await this.postServise.deleteOne(req.params.id);
    res.sendStatus(HttpStatus.NoContent); 
  } catch (e: unknown) {
              errorsHandler(e, res);
  }
}

}