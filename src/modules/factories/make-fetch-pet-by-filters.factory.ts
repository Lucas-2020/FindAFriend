import { PrismaPetRepository } from "../repositories/prisma/prisma-pet.repository";
import { FetchPetsByFiltersService } from "../services/pets/fetch-pets-by-filters.service";

export function makeFetchPetbyFilters() {
    const prismaRepository = new PrismaPetRepository();
    const useCase = new FetchPetsByFiltersService(prismaRepository);

    return useCase;
}