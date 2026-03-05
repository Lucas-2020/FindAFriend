import { describe, it, beforeAll, afterAll, beforeEach, expect } from 'vitest';
import request from 'supertest';
import { app } from '../../app';
import { prisma } from '../../lib/prisma';
import { mockCepLookup, registerOrg } from './utils';

describe('Pet Profile (e2e)', () => {
    beforeAll(async () => {
        await app.ready();
    });

    afterAll(async () => {
        await app.close();
    });

    beforeEach(async () => {
        await mockCepLookup('Volta Redonda', 'RJ');
    });

    it('should be able to get pet profile', async () => {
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
                about: 'Bob é um filhote muito carinhoso e cheio de energia',
                age: 'Filhote',
                size: 'Médio',
                energy: 'Alta',
                level_independence: 'Baixo',
                requirements: ['Ser carinhoso com os animais'],
                photos: ['https://example.com/bob.jpg'],
            });

        const pet = await prisma.pet.findFirstOrThrow({ where: { name: 'Bob' } });

        const res = await request(app.server)
            .get(`/pets/${pet.id}`)
            .send();

        expect(res.statusCode).toBe(200);
        expect(res.body).toEqual({
            name: 'Bob',
            about: 'Bob é um filhote muito carinhoso e cheio de energia',
            age: 'Filhote',
            size: 'Médio',
            energy: 'Alta',
            level_independence: 'Baixo',
            requirements: ['Ser carinhoso com os animais'],
            photos: [{ url: 'https://example.com/bob.jpg' }],
        });
    });
});