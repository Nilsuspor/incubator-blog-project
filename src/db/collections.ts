import { Collection, Db } from 'mongodb';
import { RateLimitDb } from '../rate-limit/types/ate-limit-db';
import { PasswordRecovery } from '../auth/types/refreshPasswordDB';
 


 export const RATE_LIMIT_COLLECTION_NAME = 'rate-limit'
 export const PASSWOR_RECOVERY_COLLECTION_NAME = 'password-recovery'

// Коллекция инициализируется один раз в initCollections() после подключения к БД.
// До этого момента она undefined, поэтому обращаться к ней можно только после runDB().




export let rateLimitCollection: Collection<RateLimitDb>
export let passwordRecoveryCollection: Collection<PasswordRecovery>

// Создаём объект коллекции из подключённой базы.
export function initCollections(db: Db): void {



  rateLimitCollection = db.collection<RateLimitDb>(RATE_LIMIT_COLLECTION_NAME)
  passwordRecoveryCollection = db.collection<PasswordRecovery>(PASSWOR_RECOVERY_COLLECTION_NAME)

} 