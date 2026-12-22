import { NextFunction, Request, Response } from 'express';
import { jwtService } from '../../auth/adapters/jwt.service';
import { IdType } from '../../core/types/id';

export const optionalAccessTokenGuard = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (!req.headers.authorization) {
    return next();
  }

  const [authType, token] = req.headers.authorization.split(' ');

  if (authType !== 'Bearer' || !token) {
    return next();
  }

  const payload = await jwtService.verifyToken(token);
  if (payload) {
    req.user = { id: payload.userId } as IdType;
  }

  return next();
};