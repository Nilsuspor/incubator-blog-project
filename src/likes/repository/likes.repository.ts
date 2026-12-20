import { injectable } from 'inversify';
import { LikeModel,  LikeStatus } from '../domain/likes.entity';
import { LikeDto } from '../dto/like.dto';

@injectable()
export class LikesInfoRepository {
    async createLike(dto:LikeDto):Promise<string>{
        const createdLike = await LikeModel.create(dto);
        return createdLike._id.toString()
    }

    async updateStatus (id:string, status:LikeStatus):Promise<boolean>{
        const updateResult = await LikeModel.updateOne({_id:id}, {$set:{'myStatus':status}})
        return updateResult.matchedCount > 0
    }

    async findByUserAndComment(userId: string, commentId: string) {
  return LikeModel.findOne({ userId, commentId }).lean();
}
}
