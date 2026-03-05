import type { FastifyRequest, FastifyReply } from 'fastify';
import { z } from 'zod';
import { makeFetchPetbyCity } from '../../../factories/make-fetch-pet-by-city.factory';
import { makeFetchPetbyFilters } from '../../../factories/make-fetch-pet-by-filters.factory';

export async function fetchByCity(request: FastifyRequest, reply: FastifyReply) {

    const querySchema = z.object({
        state: z.string(),
        city: z.string()
    })

    const { state, city } = querySchema.parse(request.query);

    const service = makeFetchPetbyCity();
    const { pets } = await service.execute({ state, city });

    return reply.status(200).send(pets);

}

export async function fetchByFilters(request: FastifyRequest, reply: FastifyReply) {

    const querySchema = z.object({
        state: z.string(),
        city: z.string(),

        age: z.string().optional(),
        energy: z.string().optional(),
        size: z.string().optional(),
        level_independence: z.string().optional(),
    }).transform((q) => ({
        ...q,
        age: q.age?.trim() ? q.age : undefined,
        energy: q.energy?.trim() ? q.energy : undefined,
        size: q.size?.trim() ? q.size : undefined,
        level_independence: q.level_independence?.trim() ? q.level_independence : undefined,
    }));

    const { city, state, age, energy, size, level_independence } = querySchema.parse(request.query);

    const service = makeFetchPetbyFilters();
    const { pets } = await service.execute({
        city,
        state,
        ...(age !== undefined ? { age } : {}),
        ...(energy !== undefined ? { energy } : {}),
        ...(size !== undefined ? { size } : {}),
        ...(level_independence !== undefined ? { level_independence } : {}),
    });

    return reply.status(200).send(pets);

}