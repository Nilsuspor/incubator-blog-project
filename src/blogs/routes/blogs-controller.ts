import { RequestWithQuery, RequestWithParams, RequestWithBody, RequestWithParamsAndBody } from "../../core/types/request_types";
import { Response } from "express";
import { BlogQueryInput } from "./input/blog-query.input";
import { BlogInputDto } from "../dto/blog.input.dto";
import { BlogViewModel } from "../dto/blog.view.model";
import { buildBlogPagination } from "./output/blog-list-paginated.output";
import { BlogsService } from "../application/blogs.servise";
import { BlogsQueryRepository } from "../repository/blog.query.repository";
import { errorsHandler } from "../../core/exceptions/errors-handler";
import { HttpStatus } from "../../core/types/http-statuses";

export class BlogsController {
    constructor(
        private readonly blogsService: BlogsService,
        private readonly blogsQueryRepository: BlogsQueryRepository,
        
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


}