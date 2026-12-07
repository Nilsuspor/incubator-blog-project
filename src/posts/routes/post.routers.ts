import { Router } from "express";
import { POSTS_ROUTES } from "../constants/posts.path";

import { postInputDtoValidation } from "../validation/post.input-dto.validation-middlewares";
import { inputValidationResultMiddleware } from "../../core/middlewares/validation/input-validation-result.middleware";
import { idValidation } from "../../core/middlewares/validation/params-id.validation.middleware";
import { superAdminGuardMiddleware } from "../../auth/middlewares/super_admin.guard.middleware";
import { paginationAndSortingValidation } from "../../core/middlewares/validation/query-pagination-sorting.validation.middleware";
import { PostSortFields } from "./input/post-sort-fields";
import { sanitizeQueryParams } from "../../core/middlewares/validation/sanitize-query-middleware";
import { use } from "../../core/utils/express-utils";
import { accessTokenGuard } from "../../auth/middlewares/access.token.guard";
import { createCommentForPostHandler } from "./handlers/create-comment-for-post";
import { getCommentsByPostIdHandler } from "./handlers/get-comments-by-blog-id";
import { CommentSortFields } from "../../comments/routs/input/comment-sort-fields";
import { commentInputDtoValidation } from "../../comments/validation/comment,input-dto.validation-middlewares";
import { postController } from "../../composition-root";

export const postsRouter = Router({})

    postsRouter.get(
        POSTS_ROUTES.ROOT, 
        paginationAndSortingValidation(PostSortFields),
        inputValidationResultMiddleware,
        sanitizeQueryParams,    
        use(postController.getPostListHandler));

    postsRouter.get(
        POSTS_ROUTES.BY_ID,
        idValidation,
        inputValidationResultMiddleware,
        postController.getPostHandler);

    postsRouter.get(POSTS_ROUTES.POST_COMMENTS,
        idValidation,
        paginationAndSortingValidation(CommentSortFields),
        inputValidationResultMiddleware,
        sanitizeQueryParams,
        use(getCommentsByPostIdHandler)
    )    

    postsRouter.post(POSTS_ROUTES.ROOT,
        superAdminGuardMiddleware,
        postInputDtoValidation, 
        inputValidationResultMiddleware, 
        postController.createPostHandler);

    postsRouter.put(
        POSTS_ROUTES.BY_ID, 
        superAdminGuardMiddleware,
        idValidation, 
        postInputDtoValidation,
        inputValidationResultMiddleware, 
        postController.updatePostHandler);

    postsRouter.delete(POSTS_ROUTES.BY_ID, 
        superAdminGuardMiddleware,
        idValidation,
        inputValidationResultMiddleware,
        postController.deletePostHandler)

    postsRouter.post(POSTS_ROUTES.POST_COMMENTS,
        accessTokenGuard,
        commentInputDtoValidation,
        inputValidationResultMiddleware,
        createCommentForPostHandler
    )    

    postsRouter.get(POSTS_ROUTES.POST_COMMENTS,
        paginationAndSortingValidation(CommentSortFields),
        inputValidationResultMiddleware,
        sanitizeQueryParams,
        use(getCommentsByPostIdHandler)
    )