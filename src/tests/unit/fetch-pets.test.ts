import { expect, describe, it, beforeEach } from 'vitest';
import { InMemoryPetRepository } from '../../modules/repositories/in-memory/in-memory-pet.repository';
import { InMemoryOrgRepository } from '../../modules/repositories/in-memory/in-memory-org.repository';
import { FetchPetsByCityService } from '../../modules/services/pets/fetch-pets-by-city.service';
import { hash } from 'bcryptjs';
import { FetchPetsByFiltersService } from '../../modules/services/pets/fetch-pets-by-filters.service';

let orgsRepository: InMemoryOrgRepository
let petRepository: InMemoryPetRepository

let sutByCity: FetchPetsByCityService
let sutByFilters: FetchPetsByFiltersService

describe("Fetch Pets Tests (unit)", () => {

    beforeEach(() => {
        orgsRepository = new InMemoryOrgRepository()
        petRepository = new InMemoryPetRepository(orgsRepository)
        sutByCity = new FetchPetsByCityService(petRepository);
        sutByFilters = new FetchPetsByFiltersService(petRepository);
    })

    it('should be able to fetch pets by state/city', async () => {

        orgsRepository.items.push({
            id: 'org-01',
            name: 'John Organization',
            email: 'john@organization.com',
            password_hash: await hash('123456', 6),
            whatsapp: '24999999999',
            cep: '27253005',
            city: 'Volta Redonda',
            state: 'RJ',
            address: 'Rodovia dos Metalúrgicos',
            latitude: -22.5219023,
            longitude: -44.0823499,
            created_at: new Date()
        })

        orgsRepository.items.push({
            id: 'org-02',
            name: 'Org Test',
            email: 'org@test.com',
            password_hash: 'hash',
            whatsapp: '999',
            cep: '00000-000',
            address: 'Rua X',
            city: 'Recife',
            state: 'PE',
            latitude: null,
            longitude: null,
            created_at: new Date(),
        })

        await petRepository.create({
            org: { connect: { id: 'org-01' } },
            name: 'Bob',
            about: 'Bob é um filhote muito carinhoso e cheio de energia',
            age: 'Filhote',
            size: 'Médio',
            energy: 'Alta',
            level_independence: 'Baixo',
            requirements: [
                "Ser carinhoso com os animais",
                "Ter tempo para cuidar"
            ],
            photos: {
                create: [
                    { url: 'https://adimax.com.br/wp-content/uploads/2022/05/cuidados-filhote-de-cachorro.jpg' }
                ]
            }
        })

        await petRepository.create({
            org: { connect: { id: 'org-02' } },
            name: 'Tobby',
            about: 'Tobby é um cachorro adulto muito brincalhão e protetor',
            age: 'Adulto',
            size: 'Grande',
            energy: 'Média',
            level_independence: 'Alto',
            requirements: [
                "Ter um quintal grande",
                "Não ter gatos"
            ],
            photos: {
                create: [
                    { url: 'https://lh6.googleusercontent.com/y9FbNZu5HGH7rRaBrrX2_SHV_7EW6REWLkcYxsTkoYb_McIgqZr0_nfhOIHoo-8v3iloQfZIhHj5SHIih2Gz08rovS6bBYWv8MgvMoHaRXJqlXH4V0gSIYarTxJtp7wqFRPo7e9S' }
                ]
            }
        })

        const { pets } = await sutByCity.execute({
            city: 'Volta Redonda',
            state: 'RJ'
        })

        expect(pets).toHaveLength(1);
        expect(pets).toEqual([
            expect.objectContaining({ name: 'Bob' })
        ])

    })

    it('should be able to fetch pets by filters', async () => {

        orgsRepository.items.push({
            id: 'org-01',
            name: 'John Organization',
            email: 'john@organization.com',
            password_hash: await hash('123456', 6),
            whatsapp: '24999999999',
            cep: '27253005',
            city: 'Volta Redonda',
            state: 'RJ',
            address: 'Rodovia dos Metalúrgicos',
            latitude: -22.5219023,
            longitude: -44.0823499,
            created_at: new Date()
        })

        await petRepository.create({
            org: { connect: { id: 'org-01' } },
            name: 'Bob',
            about: 'Bob é um filhote muito carinhoso e cheio de energia',
            age: 'Filhote',
            size: 'Médio',
            energy: 'Alta',
            level_independence: 'Baixo',
            requirements: [
                "Ser carinhoso com os animais",
                "Ter tempo para cuidar"
            ],
            photos: {
                create: [
                    { url: 'https://adimax.com.br/wp-content/uploads/2022/05/cuidados-filhote-de-cachorro.jpg' }
                ]
            }
        })

        await petRepository.create({
            org: { connect: { id: 'org-01' } },
            name: 'Tobby',
            about: 'Tobby é um cachorro adulto muito brincalhão e protetor',
            age: 'Adulto',
            size: 'Grande',
            energy: 'Média',
            level_independence: 'Alto',
            requirements: [
                "Ter um quintal grande",
                "Não ter gatos"
            ],
            photos: {
                create: [
                    { url: 'https://lh6.googleusercontent.com/y9FbNZu5HGH7rRaBrrX2_SHV_7EW6REWLkcYxsTkoYb_McIgqZr0_nfhOIHoo-8v3iloQfZIhHj5SHIih2Gz08rovS6bBYWv8MgvMoHaRXJqlXH4V0gSIYarTxJtp7wqFRPo7e9S' }
                ]
            }
        })

        const { pets } = await sutByFilters.execute({
            city: 'Volta Redonda',
            state: 'RJ',
            age: 'Adulto'
        })

        expect(pets).toHaveLength(1);
        expect(pets).toEqual([
            expect.objectContaining({ name: 'Tobby' })
        ])

    })

})