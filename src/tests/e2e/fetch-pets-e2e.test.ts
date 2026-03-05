import { describe, it, beforeAll, afterAll, beforeEach, expect } from 'vitest';
import request from 'supertest';
import { app } from '../../app';
import { mockCepLookup, registerOrg } from './utils';

describe('Fetch Pets (e2e)', () => {
    beforeAll(async () => {
        await app.ready();
    });

    afterAll(async () => {
        await app.close();
    });

    beforeEach(async () => {
        await mockCepLookup('Volta Redonda', 'RJ');
    });

    it('should be able to fetch pets by city', async () => {
        await registerOrg();

        const auth = await request(app.server).post('/authenticate').send({
            email: 'john@organization.com',
            password: '123456',
        });
        const token = auth.body.token as string;

        await request(app.server)
            .post('/pets')
            .set('Authorization', `Bearer ${token}`)
            .send({
                name: 'Bob',
                about: 'Bob é um filhote',
                age: 'Filhote',
                size: 'Médio',
                energy: 'Alta',
                level_independence: 'Baixo',
                photos: ['https://example.com/bob.jpg'],
            });

        const res = await request(app.server)
            .get('/pets/fetch/city')
            .query({ state: 'RJ', city: 'Volta Redonda' })
            .send();

        expect(res.statusCode).toBe(200);
        expect(res.body).toHaveLength(1);

        expect(res.body[0]).toEqual({
            petId: expect.any(String),
            name: 'Bob',
            about: 'Bob é um filhote',
            avatar: 'https://example.com/bob.jpg',
        });
    });

    it('should be able to fetch pets by filters', async () => {
        await registerOrg();

        const auth = await request(app.server).post('/authenticate').send({
            email: 'john@organization.com',
            password: '123456',
        });
        const token = auth.body.token as string;

        // Matching pet
        await request(app.server)
            .post('/pets')
            .set('Authorization', `Bearer ${token}`)
            .send({
                name: 'Bob',
                about: 'Bob é um filhote',
                age: 'Filhote',
                size: 'Médio',
                energy: 'Alta',
                level_independence: 'Baixo',
                photos: ['https://example.com/bob.jpg'],
            });

        // Not matching pet
        await request(app.server)
            .post('/pets')
            .set('Authorization', `Bearer ${token}`)
            .send({
                name: 'Thor',
                about: 'Thor é adulto',
                age: 'Adulto',
                size: 'Grande',
                energy: 'Baixa',
                level_independence: 'Alto',
                photos: ['https://example.com/thor.jpg'],
            });

        const res = await request(app.server)
            .get('/pets/fetch/filters')
            .query({
                state: 'RJ',
                city: 'Volta Redonda',
                age: 'Filhote',
                energy: 'Alta',
                size: 'Médio',
                level_independence: 'Baixo',
            })
            .send();

        expect(res.statusCode).toBe(200);
        expect(res.body[0]).toEqual({
            petId: expect.any(String),
            name: 'Bob',
            about: 'Bob é um filhote',
            avatar: 'https://example.com/bob.jpg',
        });
    });
});