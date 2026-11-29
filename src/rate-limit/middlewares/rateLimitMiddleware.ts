import { NextFunction, Request, Response } from "express";
import { rateLimitRepository } from "../repository/rate-limit.repository";
import { HttpStatus } from "../../core/types/http-statuses";
import { errorsHandler } from "../../core/exceptions/errors-handler";

export async function rateLimitGuard(req: Request, res: Response, next: NextFunction){
  try {
   const ip = req.ip || 'unknown';
const url = req.originalUrl;
const tenSecondsAgo = new Date(Date.now() - 10_000);

await rateLimitRepository.create({ ip, url, date: new Date() });
const requestsCount = await rateLimitRepository.countRequests(ip, url, tenSecondsAgo);

if (requestsCount > 5) {
  res.sendStatus(HttpStatus.TooManyRequests);
  return;
}
next();
} catch (e:unknown){
    errorsHandler(e, res)}
}