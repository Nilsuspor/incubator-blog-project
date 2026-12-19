import mongoose, { HydratedDocument } from "mongoose";

export type Post = {
    title: string;
    shortDescription: string;
    content: string;
    blogId: string;
    blogName: string;
    createdAt: string;    
}

export type PostDocument = HydratedDocument<Post>


const postSchema = new mongoose.Schema<Post>({
     title: {type:String, required: true},
    shortDescription: {type:String, required: true},
    content: {type:String, required: true},
    blogId: {type:String, required: true},
    blogName: {type:String, required: true},
    createdAt: {type:String, required: true},
},
{ versionKey: false }
)

export const PostModel = mongoose.model<Post>('Post', postSchema)