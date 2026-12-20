import 'reflect-metadata';
import { Container } from 'inversify';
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
import { LikesInfoRepository } from './likes/repository/likes.repository';
import { LikesService } from './likes/application/like.service';
import { SessionsController } from "./sessions/routes/sessions.controller";


  export const container = new Container();

  container.bind(BlogsRepository).to(BlogsRepository);
  container.bind(PostRepository).to(PostRepository);
  container.bind(CommentsRepository).to(CommentsRepository);
  container.bind(UserRepository).to(UserRepository);
  container.bind(SessionRepository).to(SessionRepository);
  container.bind(BlogsQueryRepository).to(BlogsQueryRepository);
  container.bind(AuthRepository).to(AuthRepository);
  container.bind(LikesInfoRepository).to(LikesInfoRepository)
  container.bind(PostQueryRepository).to(PostQueryRepository);
  container.bind(CommentsQueryRepository).to(CommentsQueryRepository);
  container.bind(UserQueryRepository).to(UserQueryRepository);
  container.bind(SessionQueryRepository).to(SessionQueryRepository);
  container.bind(BlogsService).to(BlogsService);
  container.bind(PostService).to(PostService);
  container.bind(UserServices).to(UserServices);
  container.bind(CommentsServices).to(CommentsServices);
  container.bind(AuthServices).to(AuthServices);
  container.bind(SessionServices).to(SessionServices);
    container.bind(LikesService).to(LikesService);
  container.bind(BlogsController).to(BlogsController);
  container.bind(PostController).to(PostController);
  container.bind(CommentsController).to(CommentsController);
  container.bind(UsersController).to(UsersController);
  container.bind(AuthController).to(AuthController);
  container.bind(SessionsController).to(SessionsController);

export const blogsController = container.get(BlogsController)
export const postController =container.get(PostController)
export const commentsController =container.get(CommentsController)
export const userController =container.get(UsersController)
export const authController =container.get(AuthController)
export const sessionsController =container.get(SessionsController)
export const sessionRepository =container.get(SessionRepository)
export const blogsQueryRepository =container.get(BlogsQueryRepository)
