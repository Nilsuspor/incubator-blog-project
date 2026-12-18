import { Types } from "mongoose";

import { Post } from "../../domain/post.entity";
import { PostViewModel } from "../../dto/post.view.model";

export function mapToPostViewModel(post:Post& { _id: Types.ObjectId }):PostViewModel{
    return{
        id:post._id.toString(),
        title:post.title,
        shortDescription:post.shortDescription,
        content:post.content,
        blogId:post.blogId,
        blogName:post.blogName,
        createdAt:post.createdAt

    }
}