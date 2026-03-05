import type { FastifyRequest, FastifyReply } from 'fastify';
import { makeGetPetProfile } from '../../../factories/make-profile-pet.factory';
import z from 'zod';

export async function profile(request: FastifyRequest, reply: FastifyReply) {

    const paramSchema = z.object({
        petId: z.string()
    })

    const { petId } = paramSchema.parse(request.params);

    const service = makeGetPetProfile();

    const { pet } = await service.execute({
        petId
    })

    return reply.status(200).send(pet);

}