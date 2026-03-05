import { PrismaPetRepository } from "../repositories/prisma/prisma-pet.repository";
import { CreatePetService } from "../services/pets/create-pets.service";

export function makeCreatePet() {
    const prismaRepository = new PrismaPetRepository();
    const useCase = new CreatePetService(prismaRepository);

    return useCase;
}