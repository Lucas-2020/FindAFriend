import { expect, describe, it, beforeEach } from 'vitest';
import { ResourceNotFoundError } from '../../modules/services/errors/resource-not-found.error';
import { InMemoryPetRepository } from '../../modules/repositories/in-memory/in-memory-pet.repository';
import { InMemoryOrgRepository } from '../../modules/repositories/in-memory/in-memory-org.repository';
import { GetPetProfileService } from '../../modules/services/pets/get-pet-profile.service';

let orgRepository: InMemoryOrgRepository
let petRepository: InMemoryPetRepository
let sut: GetPetProfileService

describe('Get Pet Profile Test (unit)', () => {

    beforeEach(() => {
        orgRepository = new InMemoryOrgRepository()
        petRepository = new InMemoryPetRepository(orgRepository);
        sut = new GetPetProfileService(petRepository);
    })

    it('should be able to get pet profile', async () => {

        const createdPet = await petRepository.create({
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

        const { pet } = await sut.execute({
            petId: createdPet?.id
        })

        expect(pet.name).toEqual('Bob');

    })

    it('should not be able to get pet profile with wrong id', async () => {

        await expect(() => sut.execute({
            petId: 'non-existing-id'
        })).rejects.toBeInstanceOf(ResourceNotFoundError);

    })

})