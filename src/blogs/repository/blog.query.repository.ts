import { injectable } from 'inversify';
import { BlogModel} from '../domain/blog.entity';
import { BlogQueryInput } from "../routes/input/blog-query.input";
import { mapToBlogViewModel } from "../utils/mappers/map-to-blog-view-model.util";
import { BlogViewModel } from "../dto/blog.view.model";
import { NotFoundException } from "../../core/exceptions/not-found.exception";


@injectable()
export class BlogsQueryRepository {

      async findMany(queryDto:BlogQueryInput
    
      ): Promise<{mappedItems:BlogViewModel[]; totalCount: number}>{
        const {
          pageNumber,
          pageSize,
          sortBy,
          sortDirection,
          searchNameTerm
         } = queryDto
    
         const skip = (pageNumber - 1) * pageSize;
         const filter = searchNameTerm
      ? { name: { $regex: searchNameTerm, $options: 'i' } }
       : {};
    
         const [items, totalCount] = await Promise.all([
            BlogModel.find(filter)
            .sort({[sortBy]: sortDirection})
            .skip(skip).limit(pageSize)
            .lean(), 
            BlogModel.countDocuments(filter)
        ] );

         const mappedItems = items.map(blog => mapToBlogViewModel(blog))
         return { mappedItems, totalCount };
        }
        

        async findById(id : string): Promise<BlogViewModel|null>{

          const foundBlog = await BlogModel.findOne({_id:id}).lean()
          if (!foundBlog){
            return null
          }
           return mapToBlogViewModel(foundBlog)
        }


        async findByIdOrFail(id: string): Promise<BlogViewModel> {
          const foundBlog = await this.findById(id);

          if (!foundBlog) {
            throw new NotFoundException('Blog not found');
        }
          return foundBlog;
        }
    
}