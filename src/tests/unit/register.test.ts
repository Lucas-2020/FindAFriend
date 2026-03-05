import { expect, describe, it, beforeEach } from 'vitest';
import { RegisterService } from '../../modules/services/orgs/register.service';
import { compare } from 'bcryptjs';
import { InMemoryOrgRepository } from '../../modules/repositories/in-memory/in-memory-org.repository';
import { OrgAlreadyExistsError } from '../../modules/services/errors/org-already-exists.error';

let orgRepository: InMemoryOrgRepository
let sut: RegisterService

describe("Register Tests (unit)", () => {

    beforeEach(() => {
        orgRepository = new InMemoryOrgRepository();
        sut = new RegisterService(orgRepository);
    })

    it("should be able to register a new org", async () => {

        const { org } = await sut.execute({
            name: 'John Organization',
            email: 'john@organization.com',
            password: '123456',
            whatsapp: '24999999999',
            cep: '27253005',
            address: 'Rodovia dos Metalúrgicos',
            latitude: -22.5219023,
            longitude: -44.0823499
        })

        expect(org.id).toEqual(expect.any(String));

    })

    it("should be able to transform the password into a hash password", async () => {

        const { org } = await sut.execute({
            name: 'John Organization',
            email: 'john@organization.com',
            password: '123456',
            whatsapp: '24999999999',
            cep: '27253005',
            address: 'Rodovia dos Metalúrgicos',
            latitude: -22.5219023,
            longitude: -44.0823499
        })

        const isPasswordHashed = await compare('123456', org.password_hash);

        expect(isPasswordHashed).toBe(true);

    })

    it("shouldn't be able to register with same email twice", async () => {

        const email = 'john@organization.com';

        await sut.execute({
            name: 'John Organization',
            email,
            password: '123456',
            whatsapp: '24999999999',
            cep: '27253005',
            address: 'Rodovia dos Metalúrgicos',
            latitude: -22.5219023,
            longitude: -44.0823499
        })

        await expect(
            sut.execute({
                name: 'John Organization',
                email,
                password: '123456',
                whatsapp: '24999999999',
                cep: '27253005',
                address: 'Rodovia dos Metalúrgicos',
                latitude: -22.5219023,
                longitude: -44.0823499
            })
        ).rejects.toBeInstanceOf(OrgAlreadyExistsError);

    })

})