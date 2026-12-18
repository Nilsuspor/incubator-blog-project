import { Types } from "mongoose";
import { Blog } from "../../domain/blog.entity";
import { BlogViewModel } from "../../dto/blog.view.model";


export function mapToBlogViewModel(blog: Blog & { _id: Types.ObjectId }): BlogViewModel {
  return {
    id: blog._id.toString(),
    name: blog.name,
    description: blog.description,
    websiteUrl: blog.websiteUrl,
    createdAt: blog.createdAt,
    isMembership: blog.isMembership,
  };
}