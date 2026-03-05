import type {
    PetListItemDTO,
    PetRepository,
    PetSearchFilters,
} from "../../repositories/pet.repository";

interface ServiceRequest {
    city: string;
    state: string;
    age?: string;
    energy?: string;
    size?: string;
    level_independence?: string;
}

interface ServiceResponse {
    pets: PetListItemDTO[];
}

export class FetchPetsByFiltersService {
    constructor(private repo: PetRepository) { }

    async execute({
        city,
        state,
        age,
        energy,
        size,
        level_independence
    }: ServiceRequest): Promise<ServiceResponse> {
        const filters: PetSearchFilters = {
            ...(age !== undefined ? { age } : {}),
            ...(energy !== undefined ? { energy } : {}),
            ...(size !== undefined ? { size } : {}),
            ...(level_independence !== undefined ? { level_independence } : {}),
        };

        const pets = await this.repo.findManyByFilters(
            city,
            state,
            filters
        );

        return { pets };
    }
}