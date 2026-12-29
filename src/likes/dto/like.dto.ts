import { LikeStatus } from "../domain/likes.entity";

export type LikeDto = {
    parentId:string;
    userId:string
    myStatus:LikeStatus
    login?:string
}