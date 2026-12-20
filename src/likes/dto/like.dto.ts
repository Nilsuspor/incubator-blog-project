import { LikeStatus } from "../domain/likes.entity";

export type LikeDto = {
    commetnId:string;
    userId:string
    myStatus:LikeStatus
}