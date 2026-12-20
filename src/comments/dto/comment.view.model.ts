import { LikeStatus } from "../../likes/domain/likes.entity"

export type CommentViewModel = {
    'id': string,
    'content':string,
    commentatorInfo: {
        'userId': string,
        'userLogin':string
    },
    'createdAt':string,
    likesInfo?:{
        likesCount : number,
        dislikesCount : number,
        myStatus:LikeStatus.None
    }
    

}