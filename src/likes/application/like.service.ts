import { injectable } from 'inversify';
import { LikesInfoRepository } from '../repository/likes.repository';
import { LikeDto } from '../dto/like.dto';

@injectable()
export class LikesService{
    constructor(private readonly likeRepository:LikesInfoRepository){}

    async createLike(dto:LikeDto){
        
    }
}