import type { PetListItemDTO, PetRepository } from "../../repositories/pet.repository";

interface ServiceRequest {
    city: string;
    state: string;
}

interface ServiceResponse {
    pets: PetListItemDTO[];
}

export class FetchPetsByCityService {
    constructor(private repo: PetRepository) { }

    async execute({ city, state }: ServiceRequest): Promise<ServiceResponse> {
        const pets = await this.repo.findManyByCity(city, state);
        return { pets };
    }
}