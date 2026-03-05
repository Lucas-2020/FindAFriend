import type { FastifyRequest, FastifyReply } from 'fastify';
import { z } from 'zod';
import { makeCreatePet } from '../../../factories/make-create-pet.factory';

export async function create(request: FastifyRequest, reply: FastifyReply) {
    const bodySchema = z.object({
        name: z.string(),
        about: z.string().optional().nullable(),
        age: z.string(),
        size: z.string(),
        energy: z.string(),
        level_independence: z.string(),
        requirements: z.array(z.string()).optional(),
        photos: z.array(z.string().url()).optional()
    })

    const { name, about, age, size, energy, level_independence, requirements, photos } = bodySchema.parse(request.body);

    const service = makeCreatePet();
    await service.execute({
        orgId: request.user.sub,
        name,
        ...(about !== undefined ? { about } : {}),
        age,
        size,
        energy,
        level_independence,
        ...(requirements !== undefined ? { requirements } : {}),
        ...(photos !== undefined ? { photos } : {}),
    });

    return reply.status(201).send();

}