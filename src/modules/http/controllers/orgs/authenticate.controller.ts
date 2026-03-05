import type { FastifyRequest, FastifyReply } from 'fastify';
import { z } from 'zod';
import { makeAuthenticate } from '../../../factories/make-authenticate.factory';
import { InvalidCredentialsError } from '../../../services/errors/invalid-credentials.error';

export async function authenticate(request: FastifyRequest, reply: FastifyReply) {

    const bodySchema = z.object({
        email: z.string().email(),
        password: z.string().min(6),
    })

    const { email, password } = bodySchema.parse(request.body);

    try {
        const service = makeAuthenticate();
        const { org } = await service.execute({ email, password });


        const token = await reply.jwtSign({}, {
            sign: {
                sub: org.id
            }
        })

        const refreshToken = await reply.jwtSign({}, {
            sign: {
                sub: org.id,
                expiresIn: '7d'
            }
        })

        return reply.status(200)
            .setCookie('refreshToken', refreshToken, {
                path: '/',
                secure: true,
                sameSite: true,
                httpOnly: true
            })
            .send({
                token
            });

    } catch (error) {

        if (error instanceof InvalidCredentialsError) {
            return reply.status(400).send({
                message: error.message
            });
        }

        throw error;

    }

}