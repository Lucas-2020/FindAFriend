import type { Prisma, Org } from "@prisma/client";
import { prisma } from "../../../lib/prisma";
import type { OrgRepository } from "../org.repository"

export class PrismaOrgRepository implements OrgRepository {

    async findById(id: string): Promise<Org | null> {

        const org = await prisma.org.findUnique({
            where: {
                id
            }
        })

        return org;

    }

    async findByEmail(email: string) {

        const org = await prisma.org.findUnique({
            where: {
                email
            }
        })

        return org;

    }

    async create(data: Prisma.OrgCreateInput) {

        const org = await prisma.org.create({
            data
        })

        return org;

    }

}