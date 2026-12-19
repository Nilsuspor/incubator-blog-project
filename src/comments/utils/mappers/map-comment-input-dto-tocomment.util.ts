
import { Comment } from "../../type/comment";
import { UserWithId } from "../../../users/domain/user.entity";


export function mapCommentInputDtoToComment(
    dto: string, user:UserWithId, postId: string):Comment{
        return {
            content: dto,
        commentatorInfo: {
        'userId': user._id.toString(),
        'userLogin':user.login
    },
    postId: postId,
    createdAt: new Date().toISOString()
        }
    }
