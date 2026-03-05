import { PrismaPetRepository } from "../repositories/prisma/prisma-pet.repository";
import { FetchPetsByCityService } from "../services/pets/fetch-pets-by-city.service";

export function makeFetchPetbyCity() {
    const prismaRepository = new PrismaPetRepository();
    const useCase = new FetchPetsByCityService(prismaRepository);

    return useCase;
}