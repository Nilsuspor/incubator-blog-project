import { Router } from "express";
import { BLOGS_ROUTES } from "../constants/blogs.path";
import { blogInputDtoValidation } from "../validation/blog.input-dto.validation-middlewares";
import { inputValidationResultMiddleware } from "../../core/middlewares/validation/input-validation-result.middleware";
import { idValidation } from "../../core/middlewares/validation/params-id.validation.middleware";
import { superAdminGuardMiddleware } from "../../auth/middlewares/super_admin.guard.middleware";
import { paginationAndSortingValidation } from "../../core/middlewares/validation/query-pagination-sorting.validation.middleware";
import { BlogSortFields } from "./input/blog-sort-field";
import { sanitizeQueryParams } from "../../core/middlewares/validation/sanitize-query-middleware";
import { PostSortFields } from "../../posts/routes/input/post-sort-fields";
import { postForBlogInputValidation } from "../../posts/validation/post.input-dto.validation-middlewares";
import { use } from "../../core/utils/express-utils";
import { blogsController } from "../../composition-root";
import { optionalAccessTokenGuard } from "../../comments/middlewares/optionalAccessTokenGuard";


export const blogsRouter = Router({})

   blogsRouter.get(BLOGS_ROUTES.ROOT, 
    paginationAndSortingValidation(BlogSortFields),
    inputValidationResultMiddleware,
    sanitizeQueryParams,
    use(blogsController.getBlogListHandler));

    blogsRouter.get(
      BLOGS_ROUTES.BY_ID,
      idValidation,
      inputValidationResultMiddleware,
        blogsController.getBlogHandler);
    
      blogsRouter.get(
      BLOGS_ROUTES.BLOG_POSTS,
      optionalAccessTokenGuard,
      idValidation,
       paginationAndSortingValidation(PostSortFields),
        inputValidationResultMiddleware, 
        sanitizeQueryParams,
        use(blogsController.getPostsByBlogId));


   blogsRouter.post(
      BLOGS_ROUTES.ROOT, 
      superAdminGuardMiddleware,
      blogInputDtoValidation, 
      inputValidationResultMiddleware, 
      blogsController.createBlogHandler);


      blogsRouter.post(
      BLOGS_ROUTES.BLOG_POSTS, 
      superAdminGuardMiddleware,
      postForBlogInputValidation,
      inputValidationResultMiddleware, 
      blogsController.createPostforBlogHandler);

    blogsRouter.put(
      BLOGS_ROUTES.BY_ID,
      superAdminGuardMiddleware,
       idValidation,
        blogInputDtoValidation, 
        inputValidationResultMiddleware,
        blogsController.updateBlogHandler);

    blogsRouter.delete(
      BLOGS_ROUTES.BY_ID, 
      superAdminGuardMiddleware,
      idValidation, 
      inputValidationResultMiddleware, 
      blogsController.deleteBlogHandler)