import { Router } from "express";
import { COMMENTS_ROUTES } from "../constants/comment.path";
import { idValidation } from "../../core/middlewares/validation/params-id.validation.middleware";
import { inputValidationResultMiddleware } from "../../core/middlewares/validation/input-validation-result.middleware";
import { accessTokenGuard } from "../../auth/middlewares/access.token.guard";
import { commentInputDtoValidation } from "../validation/comment,input-dto.validation-middlewares";
import { commentsController } from "../../composition-root";
import { likeStatusValidation } from "../validation/like.status.validation";
import { optionalAccessTokenGuard } from "../middlewares/optionalAccessTokenGuard";

export const commentRourter = Router({})

    commentRourter.get(COMMENTS_ROUTES.BY_ID,
        optionalAccessTokenGuard,
        idValidation,
        inputValidationResultMiddleware,
        commentsController.getCommentHandler
    )

    commentRourter.put(COMMENTS_ROUTES.BY_ID,
        accessTokenGuard,
        idValidation,
        commentInputDtoValidation,
        inputValidationResultMiddleware,
        commentsController.updateCommentHandler
    )

    commentRourter.delete(COMMENTS_ROUTES.BY_ID,
        accessTokenGuard,
        idValidation,
        inputValidationResultMiddleware,
        commentsController.deleteCommentHandler
    )

    commentRourter.put(COMMENTS_ROUTES.LIKE_FOR_COMMENT,
        accessTokenGuard,
        idValidation,
        likeStatusValidation,
        inputValidationResultMiddleware,
        commentsController.setLikeHandler
    )
