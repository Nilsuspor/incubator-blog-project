
import { injectable } from 'inversify';
import {Blog, BlogModel } from '../domain/blog.entity';


@injectable()
export class BlogsRepository  {
     
    async createBlog(newBlog : Blog): Promise<string>{
      const createdBlog = await BlogModel.create(newBlog);
      return createdBlog._id.toString();
    }

     async updateBlog (id : string, blog: Omit<Blog, 'createdAt'|'isMembership'>):Promise<boolean>{
        const updateResult = await BlogModel.updateOne(
          {_id: id},
          {$set: blog}
        )
        return updateResult.matchedCount>0
    }

    async deleteBlog(id:string):Promise<boolean>{
      const deleteResult = await BlogModel.deleteOne({
        _id: id
      })
      return deleteResult.deletedCount > 0;
    }

    async findById(id: string): Promise<Blog|null> {
    const foundBlog = await BlogModel.findOne({ _id: id }).lean();
    return foundBlog; 
  }

}