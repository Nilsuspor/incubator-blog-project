export type SessionDb = {
  userId: string;
  deviceId: string;
  ip: string;
  title: string;          
  lastActiveDate: string; 
  expiresAt: Date;     
};