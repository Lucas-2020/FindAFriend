import { describe, it, beforeAll, afterAll, beforeEach, expect } from 'vitest';
import { app } from '../../app';
import request from 'supertest';
import { mockCepLookup, registerOrg } from './utils';

describe('Authenticate & Refresh Token (e2e)', () => {
    beforeAll(async () => {
        await app.ready();
    });

    afterAll(async () => {
        await app.close();
    });

    beforeEach(async () => {
        await mockCepLookup('Volta Redonda', 'RJ');
    });

    it('should be able to authenticate an org', async () => {
        await registerOrg();

        const res = await request(app.server).post('/authenticate').send({
            email: 'john@organization.com',
            password: '123456',
        });

        expect(res.statusCode).toBe(200);
        expect(res.body).toHaveProperty('token');
        expect(typeof res.body.token).toBe('string');
    });

    it('should be able to refresh token using cookie', async () => {
        await registerOrg();

        const auth = await request(app.server).post('/authenticate').send({
            email: 'john@organization.com',
            password: '123456',
        })

        const setCookie = auth.headers['set-cookie'] as string[] | undefined
        expect(setCookie).toBeDefined()

        if (!setCookie) throw new Error('Missing set-cookie header')

        const authorizationCookie = setCookie.find((c) => c.startsWith('refreshToken='))
        expect(authorizationCookie).toBeDefined()

        if (!authorizationCookie) throw new Error('Missing Authorization cookie')

        const refresh = await request(app.server)
            .patch('/token/refresh')
            .set('Cookie', authorizationCookie)
            .send()

        expect(refresh.statusCode).toBe(200)
        expect(refresh.body).toHaveProperty('token')
    });
});