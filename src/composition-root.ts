import { BlogsRepository } from "./blogs/repository/blog.repository";
import { BlogsQueryRepository } from "./blogs/repository/blog.query.repository";
import { BlogsService } from "./blogs/application/blogs.servise";
import { BlogsController } from "./blogs/routes/blogs-controller";
import { PostQueryRepository } from "./posts/repository/post.query.repository";
import { PostRepository } from "./posts/repository/post.repository";
import { PostService } from "./posts/application/post.servise";
import { PostController } from "./posts/routes/posts-controller";
import { CommentsRepository } from "./comments/repository/comments.repository";
import { CommentsQueryRepository } from "./comments/repository/comment.query.repository";
import { CommentsServices } from "./comments/application/comment.servise";
import { CommentsController } from "./comments/routs/comments-controller";

export const blogsRepository = new BlogsRepository(); 
export const postRepository = new PostRepository();
export const commentRepository = new CommentsRepository();
export const blogsQueryRepository = new BlogsQueryRepository();
export const postQueryRepository = new PostQueryRepository();
export const commentsQueryRepository = new CommentsQueryRepository();

export const blogsService = new BlogsService(blogsRepository);
export const postService = new PostService(postRepository, blogsRepository);
export const commentsService = new CommentsServices(commentRepository, postRepository)

export const blogsController = new BlogsController(
  blogsService,
  blogsQueryRepository,
  postService,
  postQueryRepository,
  
);

export const postController = new PostController(
  postService, 
  postQueryRepository, 
  commentsService, 
  commentsQueryRepository
);

export const commentsController = new CommentsController(
  commentsQueryRepository, 
  commentsService
);