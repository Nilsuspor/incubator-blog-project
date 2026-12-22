import { injectable } from 'inversify';
import { LikesInfoRepository } from '../repository/likes.repository';
import { LikeDto } from '../dto/like.dto';
import { CommentsRepository } from '../../comments/repository/comments.repository';
import { LikeStatus } from '../domain/likes.entity';
import { ResultStatus } from '../../core/result/resultCode';


@injectable()
export class LikesService {
    constructor(private readonly likeRepository: LikesInfoRepository,
        private readonly commentsRepository: CommentsRepository
    ) { }

    async setLike(dto: LikeDto) {
        const { userId, commentId, myStatus } = dto
        await this.commentsRepository.findByIdOrFail(commentId)
        const foundLike = await this.likeRepository.findByUserAndComment(userId, commentId)
        const successResult = {
            status: ResultStatus.Success,
            data: null,
        };

        if (!foundLike) {
            if (myStatus === LikeStatus.None) {
                return successResult;
            }
            await this.likeRepository.createLike(dto);
            if (myStatus === LikeStatus.Like) {
                await this.commentsRepository.updateLikes(commentId, 1, 0);
            } else if (myStatus === LikeStatus.Dislike) {
                await this.commentsRepository.updateLikes(commentId, 0, 1);
            }
            return successResult;
        }


        const oldStatus = foundLike.myStatus;
        if (oldStatus === myStatus) {
            return
        }
        await this.likeRepository.updateStatus(foundLike._id.toString(), myStatus);
        if (oldStatus === LikeStatus.Like && myStatus === LikeStatus.Dislike) {
            await this.commentsRepository.updateLikes(commentId, -1, 1);
        } else if (oldStatus === LikeStatus.Dislike && myStatus === LikeStatus.Like) {
            await this.commentsRepository.updateLikes(commentId, 1, -1);
        } else if (oldStatus === LikeStatus.Like && myStatus === LikeStatus.None) {
            await this.commentsRepository.updateLikes(commentId, -1, 0);
        } else if (oldStatus === LikeStatus.Dislike && myStatus === LikeStatus.None) {
            await this.commentsRepository.updateLikes(commentId, 0, -1);
        } else if (oldStatus === LikeStatus.None && myStatus === LikeStatus.Like) {
            await this.commentsRepository.updateLikes(commentId, 1, 0);
        } else if (oldStatus === LikeStatus.None && myStatus === LikeStatus.Dislike) {
            await this.commentsRepository.updateLikes(commentId, 0, 1);
        }
        return successResult;

    }


    
}

