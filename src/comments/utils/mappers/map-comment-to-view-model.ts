
import { CommentWithId } from "../../domain/coments.entity";
import { CommentViewModel } from "../../dto/comment.view.model";
import { LikeStatus } from "../../../likes/domain/likes.entity";

export function mapToCommentViewModel(comment:CommentWithId):CommentViewModel{
    return {
            id: comment._id.toString(),
    content:comment.content,
    commentatorInfo: {
        'userId': comment.commentatorInfo.userId,
        'userLogin':comment.commentatorInfo.userLogin
    },
    createdAt:comment.createdAt,
    likesInfo:{
        likesCount:0,
        dislikesCount:0,
        myStatus: LikeStatus.None
    }
    
    }
    

}