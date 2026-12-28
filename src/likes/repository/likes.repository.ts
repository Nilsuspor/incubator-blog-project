import { injectable } from 'inversify';
import { LikeModel, LikeStatus } from '../domain/likes.entity';
import { LikeDto } from '../dto/like.dto';
import { NewestLike } from '../../posts/domain/post.entity';

@injectable()
export class LikesInfoRepository {
    async createLike(dto:LikeDto):Promise<string>{
        const createdLike = await LikeModel.create(dto);
        return createdLike._id.toString()
    }

    async updateStatus (id:string, status:LikeStatus):Promise<boolean>{
        const updateResult = await LikeModel.updateOne({_id:id}, {$set:{'myStatus':status, 'addedAt':new Date().toISOString()}})
        return updateResult.matchedCount > 0
    }

    async findByUserAndParent(userId: string, parentId: string) {
  return LikeModel.findOne({ userId, parentId }).lean();
}

async findNewestLikes(parentId: string, limit = 3): Promise<NewestLike[]> {
  const likes = await LikeModel.find({
    parentId,
    myStatus: LikeStatus.Like,
  })
    .sort({ addedAt: -1 })
    .limit(limit)
    .lean();

  return likes.map((like) => ({
    addedAt: like.addedAt,
    userId: like.userId,
    login: like.login,
  }));
}
}
