import type { Prisma, Pet, PetPhoto } from "@prisma/client";
import type { PetListItemDTO, PetRepository, PetSearchFilters } from "../pet.repository";
import { randomUUID } from "node:crypto";
import type { OrgRepository } from "../org.repository";

export class InMemoryPetRepository implements PetRepository {
    public items: Pet[] = [];
    public photos: PetPhoto[] = [];

    constructor(private orgsRepository: OrgRepository) { }

    async findById(id: string): Promise<Pet | null> {
        return this.items.find((p) => p.id === id) ?? null;
    }

    async findPhotosByPetId(petId: string): Promise<PetPhoto[]> {
        return this.photos.filter((p) => p.pet_id === petId);
    }

    async create(data: Prisma.PetCreateInput): Promise<Pet> {

        const orgId =
            "connect" in data.org && data.org.connect
                ? (data.org.connect as { id: string }).id
                : undefined;

        if (!orgId) {
            throw new Error("InMemoryPetRepository: orgId missing (expected org.connect.id)");
        }

        const pet: Pet = {
            id: randomUUID(),
            org_id: orgId,
            name: data.name,
            age: data.age,
            size: data.size,
            energy: data.energy,
            level_independence: data.level_independence,
            about: data.about ?? null,
            requirements: Array.isArray(data.requirements) ? data.requirements : [],
        };

        this.items.push(pet);

        // Processes received photos (URLs)
        const photosCreate = (data.photos as any)?.create as Array<{ url: string }> | undefined;
        if (Array.isArray(photosCreate)) {
            for (const ph of photosCreate) {
                const photo: PetPhoto = {
                    id: randomUUID(),
                    url: ph.url,
                    pet_id: pet.id,
                };
                this.photos.push(photo);
            }
        }

        return pet;
    }

    async findManyByCity(city: string, state: string): Promise<PetListItemDTO[]> {
        const result: PetListItemDTO[] = []

        for (const pet of this.items) {
            const org = await this.orgsRepository.findById(pet.org_id)
            if (!org) continue

            if (org.city !== city || org.state !== state) continue

            const firstPhotoUrl =
                this.photos.find((ph) => ph.pet_id === pet.id)?.url ?? null

            result.push({
                petId: pet.id,
                name: pet.name,
                about: pet.about,
                avatar: firstPhotoUrl,
            })
        }

        return result
    }

    async findManyByFilters(
        city: string,
        state: string,
        filters: PetSearchFilters
    ): Promise<PetListItemDTO[]> {
        const petsInCity: Pet[] = []

        for (const pet of this.items) {
            const org = await this.orgsRepository.findById(pet.org_id)
            if (!org) continue
            if (org.city !== city || org.state !== state) continue
            petsInCity.push(pet)
        }

        const filtered = petsInCity.filter((pet) => {
            if (filters.age !== undefined && pet.age !== filters.age) return false
            if (filters.energy !== undefined && pet.energy !== filters.energy) return false
            if (filters.size !== undefined && pet.size !== filters.size) return false
            if (
                filters.level_independence !== undefined &&
                pet.level_independence !== filters.level_independence
            ) return false
            return true
        })

        return filtered.map((pet) => ({
            petId: pet.id,
            name: pet.name,
            about: pet.about,
            avatar: this.photos.find((ph) => ph.pet_id === pet.id)?.url ?? null,
        }))
    }

}