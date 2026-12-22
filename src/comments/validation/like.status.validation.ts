import { body } from "express-validator";
import { LikeStatus } from "../../likes/domain/likes.entity";

const allowedStatuses = Object.values(LikeStatus);

export const likeStatusValidation = [
  body("likeStatus")
    .isString()
    .withMessage("likeStatus must be a string")
    .bail()
    .isIn(allowedStatuses)
    .withMessage(`Status must be one of: ${allowedStatuses.join(", ")}`),
];