
import { PrismaOrgRepository } from "../repositories/prisma/prisma-org.repository";
import { RegisterService } from "../services/orgs/register.service";

export function makeRegisterService() {
    const prismaRepository = new PrismaOrgRepository();
    const UseCase = new RegisterService(prismaRepository);

    return UseCase;
}