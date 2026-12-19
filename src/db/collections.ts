import { Collection, Db } from 'mongodb';
import { SessionDb } from '../sessions/types/session';
import { RateLimitDb } from '../rate-limit/types/ate-limit-db';
import { PasswordRecovery } from '../auth/types/refreshPasswordDB';
 

 export const COMMENT_COLLECTION_NAME = 'comment'
 export const SESSIONS_COLLECTION_NAME = 'sessions'
 export const RATE_LIMIT_COLLECTION_NAME = 'rate-limit'
 export const PASSWOR_RECOVERY_COLLECTION_NAME = 'password-recovery'

// Коллекция инициализируется один раз в initCollections() после подключения к БД.
// До этого момента она undefined, поэтому обращаться к ней можно только после runDB().



export let sessionsCollection: Collection<SessionDb>
export let rateLimitCollection: Collection<RateLimitDb>
export let passwordRecoveryCollection: Collection<PasswordRecovery>

// Создаём объект коллекции из подключённой базы.
export function initCollections(db: Db): void {


  sessionsCollection = db.collection<SessionDb>(SESSIONS_COLLECTION_NAME)
  rateLimitCollection = db.collection<RateLimitDb>(RATE_LIMIT_COLLECTION_NAME)
  passwordRecoveryCollection = db.collection<PasswordRecovery>(PASSWOR_RECOVERY_COLLECTION_NAME)

} 