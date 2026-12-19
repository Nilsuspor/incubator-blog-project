import { HydratedDocument, Schema, model, Types } from "mongoose"

export type ComentatorInfo = {
    userId: string,
        userLogin:string
}

export type Comment = {
    content: string,
    commentatorInfo: ComentatorInfo,
    createdAt: string,
    postId: string
}


export type CommentDocument = HydratedDocument<Comment>

const comentatorInfoSchema = new Schema<ComentatorInfo>({
    userId: { type: String, required: true },
    userLogin: { type: String, required: true },
})

export type CommentWithId = Comment & { _id: Types.ObjectId}


const commentSchema = new Schema<Comment>({
    content: { type: String, required: true },
    commentatorInfo: {type:comentatorInfoSchema, required:true},
    createdAt: { type: String, required: true },
    postId: { type: String, required: true },
})


export const CommentModel = model<Comment>("Comment", commentSchema)