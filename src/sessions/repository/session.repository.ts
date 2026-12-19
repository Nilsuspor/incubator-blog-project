import { injectable } from 'inversify';
import { SessionModel, SessionWithId } from '../domain/sessions.entity';

import { SessionDb } from '../domain/sessions.entity';


@injectable()
export class SessionRepository  {
    async create(session: SessionDb): Promise<void> {
    await SessionModel.create(session);
  }


  async findByDeviceId(deviceId: string): Promise<SessionWithId | null> {
    return SessionModel.findOne({ deviceId });
  }

  async updateSession(
    deviceId: string,
    lastActiveDate: string,
    expiresAt: Date
  ): Promise<boolean> {
    const result = await SessionModel.updateOne(
      { deviceId },
      { $set: { lastActiveDate, expiresAt } }
    );
    return result.matchedCount === 1;
  }

  async deleteByDeviceId(deviceId: string, userId: string): Promise<boolean> {
    const result = await SessionModel.deleteOne({ deviceId, userId });
    return result.deletedCount === 1;
  }

async deleteOtherSessions(
    userId: string,
    deviceId: string
): Promise<void> {
    await SessionModel.deleteMany({
        userId: userId,
        deviceId: { $ne: deviceId } 
    });
}
}