import type { PetRepository } from "../../repositories/pet.repository";
import type { Pet, PetPhoto } from "@prisma/client";
import { ResourceNotFoundError } from "../errors/resource-not-found.error";

interface ServiceRequest {
    petId: string
}

interface PetProfileDTO {
    name: string;
    about: string | null;
    age: string;
    size: string;
    energy: string;
    level_independence: string;
    requirements: string[];
    photos: { url: string }[];
}

interface ServiceResponse {
    pet: PetProfileDTO;
}

export class GetPetProfileService {
    constructor(private repo: PetRepository) { }

    async execute({ petId }: ServiceRequest): Promise<ServiceResponse> {
        const pet = await this.repo.findById(petId);
        if (!pet) throw new ResourceNotFoundError();

        const photos = await this.repo.findPhotosByPetId(petId);

        return {
            pet: {
                name: pet.name,
                about: pet.about,
                age: pet.age,
                size: pet.size,
                energy: pet.energy,
                level_independence: pet.level_independence,
                requirements: pet.requirements,
                photos: photos.map((p) => ({ url: p.url })),
            },
        };
    }
}