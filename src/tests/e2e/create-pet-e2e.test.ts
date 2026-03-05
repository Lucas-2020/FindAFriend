import { describe, it, beforeAll, afterAll, beforeEach, expect } from 'vitest';
import request from 'supertest';
import { app } from '../../app';
import { mockCepLookup, registerOrg } from './utils';

describe('Create Pet (e2e)', () => {
    beforeAll(async () => {
        await app.ready();
    });

    afterAll(async () => {
        await app.close();
    });

    beforeEach(async () => {
        await mockCepLookup('Volta Redonda', 'RJ');
    });

    it('should be able to create a pet when authenticated', async () => {
        await registerOrg();

        const auth = await request(app.server).post('/authenticate').send({
            email: 'john@organization.com',
            password: '123456',
        });

        const token = auth.body.token as string;

        const res = await request(app.server)
            .post('/pets')
            .set('Authorization', `Bearer ${token}`)
            .send({
                name: 'Bob',
                about: 'Bob é um filhote muito carinhoso e cheio de energia',
                age: 'Filhote',
                size: 'Médio',
                energy: 'Alta',
                level_independence: 'Baixo',
                requirements: ['Ser carinhoso com os animais', 'Ter tempo para cuidar'],
                photos: [
                    'https://adimax.com.br/wp-content/uploads/2022/05/cuidados-filhote-de-cachorro.jpg',
                    'https://adimax.com.br/wp-content/uploads/2022/05/cuidados-filhote-de-cachorro.jpg',
                ],
            });

        expect(res.statusCode).toBe(201);
    });

    it('should not be able to create a pet without token', async () => {
        const res = await request(app.server).post('/pets').send({
            name: 'Bob',
            age: 'Filhote',
            size: 'Médio',
            energy: 'Alta',
            level_independence: 'Baixo',
        });

        expect(res.statusCode).toBe(401);
        expect(res.body).toEqual({ message: 'Unauthorized.' });
    });
});