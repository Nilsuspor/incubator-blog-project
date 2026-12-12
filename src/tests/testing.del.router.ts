import { Router } from "express";
import { Request, Response } from 'express';
import { HttpStatus } from "../core/types/http-statuses";
import { blogCollection, commentCollection, postCollection, sessionsCollection, userCollection,rateLimitCollection, passwordRecoveryCollection } from "../db/collections";


export const testDelRouter = Router({})

testDelRouter.delete("/", async(req: Request, res: Response) => {
    const postResult = await postCollection.deleteMany({});
    const blogResult = await blogCollection.deleteMany({});
    const userResult = await userCollection.deleteMany({})
    const commentResult = await commentCollection.deleteMany({})
    const sessionsResult = await sessionsCollection.deleteMany({})
    const reteLimitResult = await rateLimitCollection.deleteMany({})
    const passwordRecoveryResult = await passwordRecoveryCollection.deleteMany({})
   
    
    console.log('Удалено постов:', postResult.deletedCount);
    console.log('Удалено блогов:', blogResult.deletedCount);
    console.log('Удалено пользователей:', userResult.deletedCount);
    console.log('Уделено комментариев', commentResult.deletedCount);
    console.log('Удалено сессий', sessionsResult.deletedCount);
    console.log('Очищено rateLimits', reteLimitResult.deletedCount)
    
    res.sendStatus(HttpStatus.NoContent);
  })