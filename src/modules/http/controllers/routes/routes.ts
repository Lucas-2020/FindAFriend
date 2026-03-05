import type { FastifyInstance } from "fastify";
import { register } from "../orgs/register.controller";
import { authenticate } from "../orgs/authenticate.controller";
import { refreshToken } from "../orgs/refresh-token.controller";
import { verifyJWT } from "../../middlewares/verify-jwt";
import { profile } from "../pets/profile.controller";
import { create } from "../pets/create.controller";
import { fetchByCity, fetchByFilters } from "../pets/fetch.controller";

export async function appRoutes(app: FastifyInstance) {

    /** Orgs */
    app.post('/orgs', register);
    app.post('/authenticate', authenticate)

    app.patch('/token/refresh', refreshToken)

    /** Pets */
    app.post('/pets', { onRequest: [verifyJWT] }, create); // This needs to be authenticated.
    app.get('/pets/:petId', profile);

    app.get('/pets/fetch/city', fetchByCity);
    app.get('/pets/fetch/filters', fetchByFilters);
}