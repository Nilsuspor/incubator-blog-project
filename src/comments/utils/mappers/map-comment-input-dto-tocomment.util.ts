
import { UserWithId } from "../../../users/domain/user.entity";
import { Comment } from "../../domain/coments.entity";

export function mapCommentInputDtoToComment(
    dto: string, user:UserWithId, postId: string):Comment{
        return {
            content: dto,
        commentatorInfo: {
        'userId': user._id.toString(),
        'userLogin':user.login
    },
    postId: postId,
    createdAt: new Date().toISOString(),
    likesInfo: {
  'likesCount': 0,
  'dislikesCount': 0,
}
        }
    }
