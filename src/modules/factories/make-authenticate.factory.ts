import { PrismaOrgRepository } from "../repositories/prisma/prisma-org.repository";
import { AuthenticateService } from "../services/orgs/authenticate.service";


export function makeAuthenticate() {
    const prismaRepository = new PrismaOrgRepository();
    const UseCase = new AuthenticateService(prismaRepository);

    return UseCase;
}