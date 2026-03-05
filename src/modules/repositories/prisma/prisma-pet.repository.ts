import type { Prisma, Pet, PetPhoto } from "@prisma/client";
import { prisma } from "../../../lib/prisma";
import type { PetListItemDTO, PetRepository, PetSearchFilters } from "../pet.repository";

export class PrismaPetRepository implements PetRepository {

    async create(data: Prisma.PetCreateInput): Promise<Pet> {

        const pet = await prisma.pet.create({
            data
        })

        return pet;

    }

    async findById(id: string): Promise<Pet | null> {

        const pets = await prisma.pet.findUnique({
            where: {
                id
            }
        })

        return pets;

    }

    async findPhotosByPetId(petId: string): Promise<PetPhoto[]> {

        const photos = await prisma.petPhoto.findMany({
            where: {
                pet_id: petId
            }
        })

        return photos;

    }

    async findManyByCity(city: string, state: string): Promise<PetListItemDTO[]> {
        const pets = await prisma.pet.findMany({
            where: {
                org: { city, state },
            },
            select: {
                id: true,
                name: true,
                about: true,
                photos: { select: { url: true } },
            },
            orderBy: { name: "asc" },
        });

        return pets.map((p) => ({
            petId: p.id,
            name: p.name,
            about: p.about,
            avatar: p.photos[0]?.url ?? null
        }));
    }

    async findManyByFilters(
        city: string,
        state: string,
        filters: PetSearchFilters
    ): Promise<PetListItemDTO[]> {
        const pets = await prisma.pet.findMany({
            where: {
                org: { city, state },
                ...(filters.age !== undefined ? { age: filters.age } : {}),
                ...(filters.energy !== undefined ? { energy: filters.energy } : {}),
                ...(filters.size !== undefined ? { size: filters.size } : {}),
                ...(filters.level_independence !== undefined
                    ? { level_independence: filters.level_independence }
                    : {}),
            },
            select: {
                id: true,
                name: true,
                about: true,
                photos: { select: { url: true } },
            },
            orderBy: { name: "asc" },
        });

        return pets.map((p) => ({
            petId: p.id,
            name: p.name,
            about: p.about,
            avatar: p.photos[0]?.url ?? null
        }));
    }

}