import { injectable } from "inversify";
import { RequestWithQuery, RequestWithParams, RequestWithBody, RequestWithParamsAndBody, RequestWithParamsAndQuery, RequestWithParamsAndQueryAndUserId } from "../../core/types/request_types";
import { Response } from "express";
import { BlogQueryInput } from "./input/blog-query.input";
import { BlogInputDto } from "../dto/blog.input.dto";
import { BlogViewModel } from "../dto/blog.view.model";
import { buildBlogPagination } from "./output/blog-list-paginated.output";
import { BlogsService } from "../application/blogs.servise";
import { BlogsQueryRepository } from "../repository/blog.query.repository";
import { errorsHandler } from "../../core/exceptions/errors-handler";
import { HttpStatus } from "../../core/types/http-statuses";
import { PostService } from "../../posts/application/post.servise";
import { PostQueryRepository } from "../../posts/repository/post.query.repository";
import { PostQueryInput } from "../../posts/routes/input/post-query.input";
import { buildPostPagination } from "../../posts/routes/output/post-list-paginated.uotput";
import { PostInputDto } from "../../posts/dto/post.input.dto";
import { PostViewModel } from "../../posts/dto/post.view.model";
import { IdType } from "../../core/types/id";

@injectable()
export class BlogsController {
    constructor(
        private readonly blogsService: BlogsService,
        private readonly blogsQueryRepository: BlogsQueryRepository,
        private readonly postService:PostService,
        private readonly postQueryRepository:PostQueryRepository

    ) { }

    getBlogListHandler = async (
        req: RequestWithQuery<BlogQueryInput>,
        res: Response,
    ) => {
        try {
            const queryInput = req.query;
            const { mappedItems, totalCount } =
                await this.blogsQueryRepository.findMany(queryInput);
            const response = buildBlogPagination(
                mappedItems,
                totalCount,
                queryInput.pageNumber,
                queryInput.pageSize,
            );
            res.status(HttpStatus.Ok).send(response);
        } catch (e: unknown) {
            errorsHandler(e, res);
        }
    };

    getBlogHandler = async (
        req: RequestWithParams<{ id: string }>,
        res: Response<BlogViewModel>
    ) => {
        try {
            const foundBlog = await this.blogsQueryRepository.findByIdOrFail(req.params.id);
            res.status(HttpStatus.Ok).send(foundBlog);

        } catch (e: unknown) {
            errorsHandler(e, res);
        }
    }

    createBlogHandler = async (
        req: RequestWithBody<BlogInputDto>, res: Response<BlogViewModel>) => {
        try {
            const createdBlogId = await this.blogsService.createBlog(req.body)
            const createdBlog = await this.blogsQueryRepository.findByIdOrFail(createdBlogId)
            res.status(HttpStatus.Created).send(createdBlog)
        } catch (e: unknown) {
            errorsHandler(e, res);
        }
    }

    updateBlogHandler = async (
        req: RequestWithParamsAndBody<{ id: string }, BlogInputDto>,
        res: Response,
    ) => {
        try {
            await this.blogsService.updateBlog(req.params.id, req.body);
            res.sendStatus(HttpStatus.NoContent);
        } catch (e: unknown) {
            errorsHandler(e, res);
        }
    };

    deleteBlogHandler = async (
        req: RequestWithParams<{ id: string }>,
        res: Response,
    ) => {
        try {
            await this.blogsService.deleteBlog(req.params.id);
            res.sendStatus(HttpStatus.NoContent);
        } catch (e: unknown) {
            console.error(e);
            errorsHandler(e, res);
        }
    };

    getPostsByBlogId = async (
    req: RequestWithParamsAndQueryAndUserId<{ id: string }, PostQueryInput, IdType>,
    res: Response
) => {
    try {
        const blogId = req.params.id;
        await this.blogsQueryRepository.findByIdOrFail(blogId);
        const queryInput = req.query;
        const userId = req.user?.id;

        const { mappedPosts, totalCount } = await this.postQueryRepository.findMany(
            queryInput,
            { blogId, userId }
        );

        const response = buildPostPagination(
            mappedPosts,
            totalCount,
            queryInput.pageNumber,
            queryInput.pageSize
        );
        res.status(HttpStatus.Ok).send(response);
    } catch (e: unknown) {
        errorsHandler(e, res);
    }
};

    createPostforBlogHandler = async(
        req: RequestWithParamsAndBody<{ id: string }, PostInputDto>,res: Response<PostViewModel>)=> {
        try{
            const blogId = req.params.id;
            const newPostId = await this.postService.createPostService(blogId, req.body);
            const postViewModel = await this.postQueryRepository.findByIdOrFail(newPostId);
            res.status(HttpStatus.Created).send(postViewModel);
        } catch (e: unknown) {
            errorsHandler(e, res);
        }
        
    }

}