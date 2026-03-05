import { expect, describe, it, beforeEach } from 'vitest';
import { CreatePetService } from '../../modules/services/pets/create-pets.service';
import { InMemoryPetRepository } from '../../modules/repositories/in-memory/in-memory-pet.repository';
import { InMemoryOrgRepository } from '../../modules/repositories/in-memory/in-memory-org.repository';

let orgsRepository: InMemoryOrgRepository
let petRepository: InMemoryPetRepository

let sut: CreatePetService

describe("Create Ptes Tests (unit)", () => {

    beforeEach(() => {
        orgsRepository = new InMemoryOrgRepository()
        petRepository = new InMemoryPetRepository(orgsRepository)
        sut = new CreatePetService(petRepository);
    })

    it("should be able to create a new pet to a organization", async () => {

        const { pet } = await sut.execute({
            orgId: 'org-01',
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
            photos: [
                "https://adimax.com.br/wp-content/uploads/2022/05/cuidados-filhote-de-cachorro.jpg"
            ]
        })

        expect(pet.id).toEqual(expect.any(String));

    })

})