import { injectable } from 'inversify';
import { LikesInfoRepository } from '../repository/likes.repository';
import { LikeDto } from '../dto/like.dto';
import { CommentsRepository } from '../../comments/repository/comments.repository';
import { LikeStatus } from '../domain/likes.entity';

@injectable()
export class LikesService{
    constructor(private readonly likeRepository:LikesInfoRepository,
                private readonly commentsRepository: CommentsRepository
    ){}

    async setLike(dto:LikeDto){
        const {userId, commentId, myStatus} = dto
        const foundComment = await this.commentsRepository.findByIdOrFail(commentId)
        const {likesCount, dislikesCount} = foundComment.likesInfo
        
        const foundLike = await this.likeRepository.findByUserAndComment(userId,commentId)
        if (!foundLike){
            if (myStatus === LikeStatus.None){
                return
            }
            await this.likeRepository.createLike(dto)
            if (myStatus===LikeStatus.Like){
               await this.commentsRepository.updateLikes(commentId,likesCount+1,dislikesCount)
                return
            }
            if (myStatus === LikeStatus.Dislike){
               await this.commentsRepository.updateLikes(commentId,likesCount,dislikesCount+1)
                return
            }
        return
        }

        }

    

    }

