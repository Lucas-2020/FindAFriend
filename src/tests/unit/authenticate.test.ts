import { expect, describe, it, beforeEach } from 'vitest';
import { hash } from 'bcryptjs';
import { InMemoryOrgRepository } from '../../modules/repositories/in-memory/in-memory-org.repository';
import { AuthenticateService } from '../../modules/services/orgs/authenticate.service';
import { InvalidCredentialsError } from '../../modules/services/errors/invalid-credentials.error';

let orgRepository: InMemoryOrgRepository
let sut: AuthenticateService

describe("Authenticate Org Tests (unit)", () => {

    beforeEach(() => {
        orgRepository = new InMemoryOrgRepository();
        sut = new AuthenticateService(orgRepository);
    })

    it("should be able to authenticate an org", async () => {

        await orgRepository.create({
            name: 'John Organization',
            email: 'john@organization.com',
            password_hash: await hash('123456', 6),
            whatsapp: '24999999999',
            cep: '27253005',
            city: 'Volta Redonda',
            state: 'RJ',
            address: 'Rodovia dos Metalúrgicos',
            latitude: -22.5219023,
            longitude: -44.0823499
        })

        const { org } = await sut.execute({
            email: 'john@organization.com',
            password: '123456'
        })

        expect(org.id).toEqual(expect.any(String));

    })

    it("shouldn't be able to authenticate with wrong email", async () => {

        await expect(() => sut.execute({
            email: 'john2@organization.com',
            password: '123456'
        })).rejects.toBeInstanceOf(InvalidCredentialsError);

    })

    it("shouldn't be able to authenticate with wrong password", async () => {

        await orgRepository.create({
            name: 'John Organization',
            email: 'john@organization.com',
            password_hash: await hash('123456', 6),
            whatsapp: '24999999999',
            cep: '27253005',
            city: 'Volta Redonda',
            state: 'RJ',
            address: 'Rodovia dos Metalúrgicos',
            latitude: -22.5219023,
            longitude: -44.0823499
        })

        await expect(() => sut.execute({
            email: 'john@organization.com',
            password: '123123'
        })).rejects.toBeInstanceOf(InvalidCredentialsError);

    })

})