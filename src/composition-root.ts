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
import { UserServices } from "./users/application/user.service";
import { UserRepository } from "./users/repository/user.repository";
import { UserQueryRepository } from "./users/repository/users.query.repository";
import { UsersController } from "./users/router/users-controller";
import { AuthServices } from "./auth/application/auth.service";
import { AuthController } from "./auth/router/auth-controller";
import { AuthRepository } from "./auth/repository/auth-repository";
import { SessionRepository } from "./sessions/repository/session.repository";
import { SessionServices } from "./sessions/application/sessions.service";
import { SessionQueryRepository } from "./sessions/repository/session.query.repository";
import { SessionsController } from "./sessions/routes/sessions.controller";

export const blogsRepository = new BlogsRepository();
export const postRepository = new PostRepository();
export const commentRepository = new CommentsRepository();
export const userRepository = new UserRepository();
export const sessionRepository = new SessionRepository();
export const blogsQueryRepository = new BlogsQueryRepository();
export const authRepository = new AuthRepository();
export const postQueryRepository = new PostQueryRepository();
export const commentsQueryRepository = new CommentsQueryRepository();
export const userQueryRepository = new UserQueryRepository();
export const sessionsQueryRepository = new SessionQueryRepository()
export const blogsService = new BlogsService(blogsRepository);
export const postService = new PostService(postRepository, blogsRepository);
export const userService = new UserServices(userRepository)
export const commentsService = new CommentsServices(commentRepository, postRepository, userService)
export const authService = new AuthServices(sessionRepository, authRepository, userRepository)
export const sessionService = new SessionServices(sessionRepository)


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

export const userController = new UsersController(
  userService,
  userQueryRepository)


export const authController = new AuthController(
  authService,
  authRepository,
  userQueryRepository)

export const sessionsController = new SessionsController(sessionService,sessionsQueryRepository)