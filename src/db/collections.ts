import { Collection, Db } from 'mongodb';
import { Blog } from '../blogs/types/blogs';
import { Post } from '../posts/types/posts';
import { User} from '../users/types/user';
import { Comment } from '../comments/type/comment';
import { SessionDb } from '../sessions/types/session';
import { RateLimitDb } from '../rate-limit/types/ate-limit-db';
import { PasswordRecovery } from '../auth/types/refreshPasswordDB';
 
export const BLOG_COLLECTION_NAME = 'blogs';
 export const POST_COLLECTION_NAME = 'posts';
 export const USER_COLLECTION_NAME = 'users';
 export const COMMENT_COLLECTION_NAME = 'comment'
 export const SESSIONS_COLLECTION_NAME = 'sessions'
 export const RATE_LIMIT_COLLECTION_NAME = 'rate-limit'
 export const PASSWOR_RECOVERY_COLLECTION_NAME = 'password-recovery'

// Коллекция инициализируется один раз в initCollections() после подключения к БД.
// До этого момента она undefined, поэтому обращаться к ней можно только после runDB().
export let blogCollection: Collection<Blog>;
 export let postCollection: Collection<Post>;
export let userCollection: Collection<User>;
export let commentCollection: Collection<Comment>;
export let sessionsCollection: Collection<SessionDb>
export let rateLimitCollection: Collection<RateLimitDb>
export let passwordRecoveryCollection: Collection<PasswordRecovery>

// Создаём объект коллекции из подключённой базы.
export function initCollections(db: Db): void {
  blogCollection = db.collection<Blog>(BLOG_COLLECTION_NAME);
  postCollection = db.collection<Post>(POST_COLLECTION_NAME);
  userCollection = db.collection<User>(USER_COLLECTION_NAME);
  commentCollection = db.collection<Comment>(COMMENT_COLLECTION_NAME)
  sessionsCollection = db.collection<SessionDb>(SESSIONS_COLLECTION_NAME)
  rateLimitCollection = db.collection<RateLimitDb>(RATE_LIMIT_COLLECTION_NAME)
  passwordRecoveryCollection = db.collection<PasswordRecovery>(PASSWOR_RECOVERY_COLLECTION_NAME)

} 