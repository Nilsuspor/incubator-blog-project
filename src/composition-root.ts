import { BlogsRepository } from "./blogs/repository/blog.repository";
import { BlogsQueryRepository } from "./blogs/repository/blog.query.repository";
import { BlogsService } from "./blogs/application/blogs.servise";
import { BlogsController } from "./blogs/routes/blogs-controller";

export const blogsRepository = new BlogsRepository(); 
export const blogsQueryRepository = new BlogsQueryRepository();
const blogsService = new BlogsService(blogsRepository);
export const blogsController = new BlogsController(
  blogsService,
  blogsQueryRepository,
);