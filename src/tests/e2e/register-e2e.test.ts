import { describe, it, beforeAll, afterAll, beforeEach, expect } from 'vitest';
import request from 'supertest';
import { app } from '../../app';
import { mockCepLookup, orgPayload } from './utils';

describe('Register Org (e2e)', () => {
    beforeAll(async () => {
        await app.ready();
    });

    afterAll(async () => {
        await app.close();
    });

    beforeEach(async () => {
        await mockCepLookup('Volta Redonda', 'RJ');
    });

    it('should be able to register an org', async () => {
        const res = await request(app.server).post('/orgs').send(orgPayload());

        expect(res.statusCode).toBe(201);
    });

    it('should not be able to register an org with same email twice', async () => {
        await request(app.server).post('/orgs').send(orgPayload());

        const res = await request(app.server).post('/orgs').send(orgPayload());

        expect(res.statusCode).toBe(409);
        expect(res.body).toEqual({ message: 'Already exists an org with this email.' });
    });
});