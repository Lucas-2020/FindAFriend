import type { Prisma, Pet, PetPhoto } from "@prisma/client";

export interface PetSearchFilters {
    age?: string;
    energy?: string;
    size?: string;
    level_independence?: string;
}

export interface PetListItemDTO {
    petId: string
    name: string
    about: string | null
    avatar: string | null
}

export interface PetRepository {
    create(data: Prisma.PetCreateInput): Promise<Pet>

    findById(id: string): Promise<Pet | null>

    findPhotosByPetId(petId: string): Promise<PetPhoto[]>

    findManyByCity(city: string, state: string): Promise<PetListItemDTO[]>;

    findManyByFilters(
        city: string,
        state: string,
        filters: PetSearchFilters
    ): Promise<PetListItemDTO[]>;

}