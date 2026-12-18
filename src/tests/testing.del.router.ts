import { Router, Request, Response } from "express";
import { HttpStatus } from "../core/types/http-statuses";
import {
  commentCollection,
  sessionsCollection,
  userCollection,
  rateLimitCollection,
  passwordRecoveryCollection,
} from "../db/collections";
import { BlogModel } from "../blogs/domain/blog.entity"; // проверь свой путь
import { PostModel } from "../posts/domain/post.entity"; // проверь свой путь

export const testDelRouter = Router({});

testDelRouter.delete("/", async (req: Request, res: Response) => {
  const [
    blogResult,
    postResult,
    userResult,
    commentResult,
    sessionsResult,
    rateLimitResult,
  ] = await Promise.all([
    BlogModel.deleteMany({}),
    PostModel.deleteMany({}),
    userCollection.deleteMany({}),
    commentCollection.deleteMany({}),
    sessionsCollection.deleteMany({}),
    rateLimitCollection.deleteMany({}),
    passwordRecoveryCollection.deleteMany({}),
  ]);

  console.log('Удалено блогов:', blogResult.deletedCount);
  console.log('Удалено постов:', postResult.deletedCount);
  console.log('Удалено пользователей:', userResult.deletedCount);
  console.log('Удалено комментариев:', commentResult.deletedCount);
  console.log('Удалено сессий:', sessionsResult.deletedCount);
  console.log('Очищено rateLimits:', rateLimitResult.deletedCount);

  res.sendStatus(HttpStatus.NoContent);
});