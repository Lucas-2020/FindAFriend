import fastify from 'fastify';
import fastifyCookie from '@fastify/cookie';
import { ZodError } from 'zod';
import { env } from './env';
import fastifyJwt from '@fastify/jwt';

import { prisma } from './lib/prisma';
import { appRoutes } from './modules/http/controllers/routes/routes';

export const app = fastify();

app.addHook('onClose', async () => {
    await prisma.$disconnect()
})

app.register(fastifyJwt, {
    secret: env.JWT_SECRET,
    cookie: {
        cookieName: 'refreshToken',
        signed: false
    },
    sign: {
        expiresIn: '30m'
    }
})

app.register(fastifyCookie)

// Rotes
app.register(appRoutes)

app.setErrorHandler((error, _request, reply) => {
    if (error instanceof ZodError) {
        return reply.status(400).send({
            message: "Validation error",
            issues: error.format()
        })
    }

    if (env.NODE_ENV !== "production") {
        console.error(error);
    } else {
        // Here we could log the error to an external service like Sentry, LogRocket, DataDog etc.
    }

    return reply.status(500).send({
        message: "Internal server error"
    })
})