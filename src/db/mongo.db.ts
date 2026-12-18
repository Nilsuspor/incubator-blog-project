import { Db, MongoClient } from 'mongodb';
import { SETTINGS } from '../settings/config';
import { initCollections} from './collections';
import mongoose from 'mongoose'; 


export let client: MongoClient;
 
// Подключение к БД
export async function runDB(url: string): Promise<void> {
  client = new MongoClient(url);
  const db: Db = client.db(SETTINGS.DB_NAME);
 
  initCollections(db);
 
  try {
    await client.connect();
    await db.command({ ping: 1 });
    await mongoose.connect(url, { dbName: SETTINGS.DB_NAME });
    console.log('✅ Connected to the database');
  } catch (e) {
    await client.close();
    await mongoose.disconnect()
    throw new Error(`❌ Database not connected: ${e}`);
  }
}

export async function stopDb() {
    await client.close();
    console.log("Connection to db closed");
    await mongoose.disconnect()
}