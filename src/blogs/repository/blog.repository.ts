
import { injectable } from 'inversify';
import { Blog } from "../types/blogs";
import { blogCollection } from "../../db/collections";
import { ObjectId } from "mongodb";

@injectable()
export class BlogsRepository  {
     
    async createBlog(newBlog : Blog): Promise<string>{
       const insertResult = await blogCollection.insertOne(newBlog)
    return insertResult.insertedId.toString()
    }

     async updateBlog (id : string, blog: Omit<Blog, 'createdAt'|'isMembership'>):Promise<boolean>{
        const updateResult = await blogCollection.updateOne(
          {_id: new ObjectId(id)},
          {$set: blog}
        )
        return updateResult.matchedCount>0
    }

    async deleteBlog(id:string):Promise<boolean>{
      const deleteResult = await blogCollection.deleteOne({
        _id: new ObjectId(id)
      })
      return deleteResult.deletedCount > 0;
    }

    async findById(id: string): Promise<Blog|null> {
    const foundBlog = await blogCollection.findOne({ _id: new ObjectId(id) });
    return foundBlog; 
  }

}