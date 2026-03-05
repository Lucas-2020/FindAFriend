import type { Pet } from "@prisma/client";
import type { PetRepository } from "../../repositories/pet.repository";

interface ServiceRequest {
    orgId: string,
    name: string
    about?: string | null
    age: string
    size: string
    energy: string
    level_independence: string
    requirements?: string[]
    photos?: string[] // Image URLs (without S3)
}

interface ServiceResponse {
    pet: Pet;
}

export class CreatePetService {
    constructor(private repo: PetRepository) { }

    async execute({ orgId, name, about, age, size, energy, level_independence, requirements, photos }: ServiceRequest): Promise<ServiceResponse> {

        const pet = await this.repo.create({
            org: { connect: { id: orgId } },
            name,
            age,
            size,
            energy,
            level_independence,
            ...(about !== undefined ? { about } : {}),
            ...(requirements !== undefined ? { requirements } : {}),
            ...(photos?.length
                ? { photos: { create: photos.map((url) => ({ url })) } }
                : {}),
        })

        return { pet };

    }
}