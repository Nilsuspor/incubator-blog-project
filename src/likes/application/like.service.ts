import { injectable } from 'inversify';
import { LikesInfoRepository } from '../repository/likes.repository';
import { LikeDto } from '../dto/like.dto';
import { CommentsRepository } from '../../comments/repository/comments.repository';
import { LikeStatus } from '../domain/likes.entity';
import { ResultStatus } from '../../core/result/resultCode';


@injectable()
export class LikesService {
    constructor(
        private readonly likeRepository: LikesInfoRepository,
        private readonly commentsRepository: CommentsRepository
    ) {}

    async setLike(dto: LikeDto) {
        const { userId, parentId: commentId, myStatus } = dto;
        await this.commentsRepository.findByIdOrFail(commentId);

        const foundLike = await this.likeRepository.findByUserAndComment(userId, commentId);

        if (!foundLike) {
            await this.createLike(dto);
        } else if (foundLike.myStatus !== myStatus) {
            await this.updateLike(
                commentId,
                foundLike._id.toString(),
                foundLike.myStatus,
                myStatus
            );
        }

        return {
            status: ResultStatus.Success,
            data: null,
        };
    }

    private async createLike(dto: LikeDto) {
        if (dto.myStatus === LikeStatus.None) return;

        await this.likeRepository.createLike(dto);

        const { likesDelta, dislikesDelta } = this.calculateDeltas(
            LikeStatus.None,
            dto.myStatus
        );
        await this.commentsRepository.updateLikes(dto.parentId, likesDelta, dislikesDelta);
    }

    private async updateLike(
        commentId: string,
        likeId: string,
        oldStatus: LikeStatus,
        newStatus: LikeStatus
    ) {
        await this.likeRepository.updateStatus(likeId, newStatus);

        const { likesDelta, dislikesDelta } = this.calculateDeltas(oldStatus, newStatus);
        await this.commentsRepository.updateLikes(commentId, likesDelta, dislikesDelta);
    }

    private calculateDeltas(oldStatus: LikeStatus, newStatus: LikeStatus) {
        let likesDelta = 0;
        let dislikesDelta = 0;

        if (oldStatus === LikeStatus.Like) likesDelta -= 1;
        if (oldStatus === LikeStatus.Dislike) dislikesDelta -= 1;

        if (newStatus === LikeStatus.Like) likesDelta += 1;
        if (newStatus === LikeStatus.Dislike) dislikesDelta += 1;

        return { likesDelta, dislikesDelta };
    }
}
