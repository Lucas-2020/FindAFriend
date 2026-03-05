import { vi } from 'vitest';
import request from 'supertest';
import { app } from '../../app';
import { prisma } from '../../lib/prisma';

type RegisterOrgInput = {
    name?: string;
    email?: string;
    password?: string;
    whatsapp?: string;
    cep?: string;
    address?: string;
    latitude?: number | null;
    longitude?: number | null;
};

export async function mockCepLookup(city = 'Volta Redonda', state = 'RJ') {
    // Register service calls global fetch (ViaCEP). Mock it so E2E doesn't depend on network.
    vi.stubGlobal(
        'fetch',
        vi.fn(async () => {
            return {
                ok: true,
                json: async () => ({ localidade: city, uf: state }),
            } as any;
        }),
    );
}

export async function resetDatabase() {
    // Order matters due to relationships
    /*await prisma.petPhoto.deleteMany();
    await prisma.pet.deleteMany();
    await prisma.org.deleteMany();*/
}

export function orgPayload(overrides: RegisterOrgInput = {}) {
    return {
        name: overrides.name ?? 'John Organization',
        email: overrides.email ?? 'john@organization.com',
        password: overrides.password ?? '123456',
        whatsapp: overrides.whatsapp ?? '24999999999',
        cep: overrides.cep ?? '27253005',
        address: overrides.address ?? 'Rodovia dos Metalúrgicos',
        latitude: overrides.latitude ?? -22.5219023,
        longitude: overrides.longitude ?? -44.0823499,
    };
}

export async function registerOrg(overrides: RegisterOrgInput = {}) {
    const res = await request(app.server).post('/orgs').send(orgPayload(overrides));
    return res;
}

export async function authenticateOrg(email = 'john@organization.com', password = '123456') {
    const agent = request.agent(app.server);

    const auth = await agent.post('/authenticate').send({ email, password });

    return { agent, auth };
}