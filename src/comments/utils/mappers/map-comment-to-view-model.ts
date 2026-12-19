
import { CommentWithId } from "../../domain/coments.entity";
import { CommentViewModel } from "../../dto/comment.view.model";

export function mapToCommentViewModel(comment:CommentWithId):CommentViewModel{
    return {
            id: comment._id.toString(),
    content:comment.content,
    commentatorInfo: {
        'userId': comment.commentatorInfo.userId,
        'userLogin':comment.commentatorInfo.userLogin
    },
    createdAt:comment.createdAt
    }

}