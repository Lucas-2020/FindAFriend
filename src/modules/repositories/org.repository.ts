import type { Prisma, Org } from "@prisma/client";

export interface OrgRepository {
    findById(id: string): Promise<Org | null>

    findByEmail(email: string): Promise<Org | null>

    create(data: Prisma.OrgCreateInput): Promise<Org>
}