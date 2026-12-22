
import { CommentWithId } from "../../domain/coments.entity";
import { CommentViewModel } from "../../dto/comment.view.model";
import { LikeStatus } from "../../../likes/domain/likes.entity";


export function mapToCommentViewModel(comment:CommentWithId, myStatus: LikeStatus):CommentViewModel{
    return {
            id: comment._id.toString(),
    content:comment.content,
    commentatorInfo: {
        'userId': comment.commentatorInfo.userId,
        'userLogin':comment.commentatorInfo.userLogin
    },
    createdAt:comment.createdAt,
    likesInfo:{
        likesCount:comment.likesInfo.likesCount,
        dislikesCount:comment.likesInfo.dislikesCount,
        myStatus: myStatus
    }
    
    }
    

}