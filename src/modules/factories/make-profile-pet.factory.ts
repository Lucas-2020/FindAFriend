import { PrismaPetRepository } from "../repositories/prisma/prisma-pet.repository";
import { GetPetProfileService } from "../services/pets/get-pet-profile.service";

export function makeGetPetProfile() {
    const prismaRepository = new PrismaPetRepository();
    const useCase = new GetPetProfileService(prismaRepository);

    return useCase;
}