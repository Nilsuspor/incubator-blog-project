import mongoose from 'mongoose';
import { SETTINGS } from '../settings/config';

export async function runDB(url: string): Promise<void> {
  try {
    await mongoose.connect(url, { dbName: SETTINGS.DB_NAME });
    console.log('✅ Connected to the database');
  } catch (e) {
    await mongoose.disconnect();
    throw new Error(`❌ Database not connected: ${e}`);
  }
}

export async function stopDb(): Promise<void> {
  await mongoose.disconnect();
  console.log('Connection to db closed');
}