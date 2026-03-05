import type { FastifyRequest, FastifyReply } from 'fastify';
import { z } from 'zod';
import { OrgAlreadyExistsError } from '../../../services/errors/org-already-exists.error';
import { makeRegisterService } from '../../../factories/make-register.factory';

export async function register(request: FastifyRequest, reply: FastifyReply) {

    const bodySchema = z.object({
        name: z.string(),
        email: z.string().email(),
        password: z.string().min(6),
        whatsapp: z.string(),
        cep: z.string(),
        address: z.string(),
        latitude: z.number().nullable(),
        longitude: z.number().nullable()
    })

    const { name, email, password, whatsapp, cep, address, latitude, longitude } = bodySchema.parse(request.body);

    try {
        const service = makeRegisterService();

        await service.execute({ name, email, password, whatsapp, cep, address, latitude, longitude });
    } catch (error) {
        if (error instanceof OrgAlreadyExistsError) {
            return reply.status(409).send({
                message: error.message
            });
        }

        throw error;

    }

    return reply.status(201).send();

}