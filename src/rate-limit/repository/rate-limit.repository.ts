import { RateLimitDb } from "../types/ate-limit-db";
import { rateLimitCollection } from "../../db/collections";

export const rateLimitRepository = {
    async create(doc:RateLimitDb):Promise<void>{
        await rateLimitCollection.insertOne(doc)
    },


      async countRequests(ip: string, url: string, fromDate: Date): Promise<number>{
            const number = await rateLimitCollection.countDocuments({ ip, url, date: { $gte: fromDate } })
        return number
    }
}