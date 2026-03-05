import type { Prisma, Org } from "@prisma/client";
import type { OrgRepository } from "../org.repository";
import { randomUUID } from "node:crypto";

export class InMemoryOrgRepository implements OrgRepository {
    public items: Org[] = [];

    async findById(id: string): Promise<Org | null> {
        const org = this.items.find((item) => item.id === id);
        return org ?? null;
    }

    async findByEmail(email: string): Promise<Org | null> {
        const org = this.items.find((item) => item.email === email);
        return org ?? null;
    }

    async create(data: Prisma.OrgCreateInput): Promise<Org> {
        const org: Org = {
            id: randomUUID(),
            name: data.name,
            email: data.email,
            password_hash: data.password_hash,
            whatsapp: data.whatsapp,
            cep: data.cep,
            address: data.address,
            city: data.city,
            state: data.state,
            latitude: data.latitude ?? null,
            longitude: data.longitude ?? null,
            created_at: new Date(),
        };

        this.items.push(org);

        return org;
    }
}