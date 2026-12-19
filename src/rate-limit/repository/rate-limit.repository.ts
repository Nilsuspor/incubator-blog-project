import { RateLimitDb } from "../domain/rate-limit.entity";
import { RateLimitModel } from "../domain/rate-limit.entity";

export const rateLimitRepository = {
    async create(doc:RateLimitDb):Promise<void>{
        await RateLimitModel.create(doc)
    },


      async countRequests(ip: string, url: string, fromDate: Date): Promise<number>{
            const number = await RateLimitModel.countDocuments({ ip, url, date: { $gte: fromDate } })
        return number
    }
}