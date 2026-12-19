import request from 'supertest';
import express from 'express';
import { setupApp } from '../../setup-app';
import { runDB, stopDb } from '../../db/mongo.db';
import { SETTINGS } from '../../settings/config';
import { HttpStatus } from '../../core/types/http-statuses';

const app = express();
setupApp(app);

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const extractRefreshCookie = (res: request.Response): string => {
  const cookies = res.headers['set-cookie'];
  const list = Array.isArray(cookies) ? cookies : [cookies];
  const refreshCookie = list.find((c: string) => c.startsWith('refreshToken='));
  if (!refreshCookie) {
    throw new Error('refreshToken cookie not found');
  }
  return refreshCookie.split(';')[0]; // "refreshToken=..."
};

describe('Security Devices API (e2e)', () => {
  beforeAll(async () => {
    await runDB(SETTINGS.MONGO_URL);
    await request(app).delete('/testing/all-data').expect(HttpStatus.NoContent);
  });

  afterAll(async () => {
    await stopDb();
  });

  // Общие переменные для сквозного сценария
  const user1 = { login: 'devUser1', password: 'password123', email: 'dev1@example.com' };
  const user2 = { login: 'devUser2', password: 'password123', email: 'dev2@example.com' };

  let cookie1: string;
  let cookie2: string;
  let cookie3: string;
  let cookie4: string;
  let user2Cookie: string;

  let devicesSnapshot: Array<{
    ip: string;
    title: string;
    lastActiveDate: string;
    deviceId: string;
  }> = [];

  it('1. Create user and login 4 times with different User-Agents', async () => {
    // Создаём юзера через superadmin
    await request(app)
      .post('/users')
      .set('Authorization', 'Basic YWRtaW46cXdlcnR5')
      .send(user1)
      .expect(HttpStatus.Created);

    const loginWithAgent = async (agent: string) => {
      const res = await request(app)
        .post('/auth/login')
        .set('User-Agent', agent)
        .send({ loginOrEmail: user1.login, password: user1.password })
        .expect(HttpStatus.Ok);
      return extractRefreshCookie(res);
    };

    cookie1 = await loginWithAgent('Chrome / Windows');
    cookie2 = await loginWithAgent('Firefox / Linux');
    cookie3 = await loginWithAgent('Safari / macOS');
    cookie4 = await loginWithAgent('Edge / Android');

    const res = await request(app)
      .get('/security/devices')
      .set('Cookie', cookie1)
      .expect(HttpStatus.Ok);

    expect(res.body).toHaveLength(4);
    expect(res.body.map((d: any) => d.title)).toEqual(
      expect.arrayContaining([
        'Chrome / Windows',
        'Firefox / Linux',
        'Safari / macOS',
        'Edge / Android',
      ])
    );

    devicesSnapshot = res.body;
  });

  it('2. Should return 401, 404, 403 errors correctly', async () => {
    // 401 — без cookie
    await request(app).get('/security/devices').expect(HttpStatus.Unauthorized);
    await request(app).delete('/security/devices').expect(HttpStatus.Unauthorized);
    await request(app)
      .delete(`/security/devices/${devicesSnapshot[0].deviceId}`)
      .expect(HttpStatus.Unauthorized);

    // 404 — несуществующий deviceId
    await request(app)
      .delete('/security/devices/non-existent-device-id-123')
      .set('Cookie', cookie1)
      .expect(HttpStatus.NotFound);

    // 403 — попытка удалить чужую сессию другим пользователем
    await request(app)
      .post('/users')
      .set('Authorization', 'Basic YWRtaW46cXdlcnR5')
      .send(user2)
      .expect(HttpStatus.Created);

    const login2 = await request(app)
      .post('/auth/login')
      .set('User-Agent', 'User2 Browser')
      .send({ loginOrEmail: user2.login, password: user2.password })
      .expect(HttpStatus.Ok);
    user2Cookie = extractRefreshCookie(login2);

    await request(app)
      .delete(`/security/devices/${devicesSnapshot[0].deviceId}`)
      .set('Cookie', user2Cookie)
      .expect(HttpStatus.Forbidden);
  });

  it('3. Refresh token of device 1 -> count & deviceIds unchanged, lastActiveDate of device 1 changed', async () => {
    const oldDevice1 = devicesSnapshot.find((d) => d.title === 'Chrome / Windows')!;
    const oldDeviceIds = devicesSnapshot.map((d) => d.deviceId).sort();

    await delay(1100); // ждём новую секунду для JWT iat

    const refreshRes = await request(app)
      .post('/auth/refresh-token')
      .set('Cookie', cookie1)
      .expect(HttpStatus.Ok);

    const oldCookie1 = cookie1;
    cookie1 = extractRefreshCookie(refreshRes);

    // Старый refreshToken девайса 1 больше не должен работать (401)
    await request(app)
      .get('/security/devices')
      .set('Cookie', oldCookie1)
      .expect(HttpStatus.Unauthorized);

    // Запрашиваем список с новым токеном
    const res = await request(app)
      .get('/security/devices')
      .set('Cookie', cookie1)
      .expect(HttpStatus.Ok);

    expect(res.body).toHaveLength(4);
    expect(res.body.map((d: any) => d.deviceId).sort()).toEqual(oldDeviceIds);

    const updatedDevice1 = res.body.find((d: any) => d.deviceId === oldDevice1.deviceId);
    expect(updatedDevice1.lastActiveDate).not.toBe(oldDevice1.lastActiveDate);

    // У остальных девайсов lastActiveDate не изменилась
    for (const oldDev of devicesSnapshot) {
      if (oldDev.deviceId !== oldDevice1.deviceId) {
        const sameDev = res.body.find((d: any) => d.deviceId === oldDev.deviceId);
        expect(sameDev.lastActiveDate).toBe(oldDev.lastActiveDate);
      }
    }

    devicesSnapshot = res.body;
  });

  it('4. Delete device 2 using device 1 token -> device 2 removed from list', async () => {
    const device2 = devicesSnapshot.find((d) => d.title === 'Firefox / Linux')!;

    await request(app)
      .delete(`/security/devices/${device2.deviceId}`)
      .set('Cookie', cookie1)
      .expect(HttpStatus.NoContent);

    const res = await request(app)
      .get('/security/devices')
      .set('Cookie', cookie1)
      .expect(HttpStatus.Ok);

    expect(res.body).toHaveLength(3);
    expect(res.body.find((d: any) => d.deviceId === device2.deviceId)).toBeUndefined();

    // Доп. проверка: токен удалённого девайса 2 теперь невалиден (401)
    await request(app)
      .get('/security/devices')
      .set('Cookie', cookie2)
      .expect(HttpStatus.Unauthorized);

    devicesSnapshot = res.body;
  });

  it('5. Logout device 3 -> device 3 removed from list', async () => {
    const device3 = devicesSnapshot.find((d) => d.title === 'Safari / macOS')!;

    await request(app)
      .post('/auth/logout')
      .set('Cookie', cookie3)
      .expect(HttpStatus.NoContent);

    const res = await request(app)
      .get('/security/devices')
      .set('Cookie', cookie1)
      .expect(HttpStatus.Ok);

    expect(res.body).toHaveLength(2);
    expect(res.body.find((d: any) => d.deviceId === device3.deviceId)).toBeUndefined();

    // Доп. проверка: токен разлогиненного девайса 3 больше не работает
    await request(app)
      .post('/auth/refresh-token')
      .set('Cookie', cookie3)
      .expect(HttpStatus.Unauthorized);
  });

  it('6. Delete all other devices using device 1 -> only device 1 remains', async () => {
    const device1 = devicesSnapshot.find((d) => d.title === 'Chrome / Windows')!;

    await request(app)
      .delete('/security/devices')
      .set('Cookie', cookie1)
      .expect(HttpStatus.NoContent);

    const res = await request(app)
      .get('/security/devices')
      .set('Cookie', cookie1)
      .expect(HttpStatus.Ok);

    expect(res.body).toHaveLength(1);
    expect(res.body[0].deviceId).toBe(device1.deviceId);

    // Доп. проверка: девайс 4 тоже выбит
    await request(app)
      .get('/security/devices')
      .set('Cookie', cookie4)
      .expect(HttpStatus.Unauthorized);
  });
});