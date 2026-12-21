import { LikeStatus } from "../domain/likes.entity";

export type LikeDto = {
    commentId:string;
    userId:string
    myStatus:LikeStatus
}