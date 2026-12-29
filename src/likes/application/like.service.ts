import { injectable } from 'inversify';
import { LikesInfoRepository } from '../repository/likes.repository';
import { LikeDto } from '../dto/like.dto';
import { CommentsRepository } from '../../comments/repository/comments.repository';
import { LikeStatus } from '../domain/likes.entity';
import { ResultStatus } from '../../core/result/resultCode';
import { PostRepository } from '../../posts/repository/post.repository';
import { UserRepository } from '../../users/repository/user.repository';


@injectable()
export class LikesService {
    constructor(
        private readonly likeRepository: LikesInfoRepository,
        private readonly commentsRepository: CommentsRepository,
        private readonly postRepository: PostRepository,
        private readonly userRepository: UserRepository
    ) { }

    async setLikeforComment(dto: LikeDto) {
        const { userId, parentId: commentId, myStatus } = dto;
        await this.commentsRepository.findByIdOrFail(commentId);

        const foundLike = await this.likeRepository.findByUserAndParent(userId, commentId);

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


    async setLikeForPost(dto: LikeDto) {
    const { userId, parentId: postId, myStatus } = dto;
    await this.postRepository.finfByIdOrThrow(postId);
    const foundLike = await this.likeRepository.findByUserAndParent(userId, postId);

    if (!foundLike) {
        if (myStatus === LikeStatus.None) {
            return { status: ResultStatus.Success, data: null };
        }

        const user = await this.userRepository.findById(userId);
        if (!user) {
            return { status: ResultStatus.NotFound, data: null };
        }

        await this.likeRepository.createLike({
            ...dto,
            login: user.login,
        });

        const { likesDelta, dislikesDelta } = this.calculateDeltas(
            LikeStatus.None,
            myStatus
        );
        const newestLikes = await this.likeRepository.findNewestLikes(postId);
        await this.postRepository.updateLikes(
            postId,
            likesDelta,
            dislikesDelta,
            newestLikes
        );
    } else if (foundLike.myStatus !== myStatus) {
        await this.likeRepository.updateStatus(foundLike._id.toString(), myStatus);
        const { likesDelta, dislikesDelta } = this.calculateDeltas(
            foundLike.myStatus,
            myStatus
        );
        const newestLikes = await this.likeRepository.findNewestLikes(postId);
        await this.postRepository.updateLikes(
            postId,
            likesDelta,
            dislikesDelta,
            newestLikes
        );
    }

    return { status: ResultStatus.Success, data: null };
}
}
