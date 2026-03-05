import { hash } from "bcryptjs";
import type { OrgRepository } from "../../repositories/org.repository";
import { OrgAlreadyExistsError } from "../errors/org-already-exists.error";
import { getCityByCEP } from "../../../utils/get-city-by-cep"

import type { Org } from "@prisma/client";

interface ServiceRequest {
    name: string,
    email: string,
    password: string,
    whatsapp: string,
    cep: string,
    address: string,
    latitude?: number | null,
    longitude?: number | null
}

interface ServiceResponse {
    org: Org;
}

export class RegisterService {
    constructor(private repo: OrgRepository) { }

    async execute({ name, email, password, whatsapp, cep, address, latitude, longitude }: ServiceRequest): Promise<ServiceResponse> {

        const orgWithSameEmail = await this.repo.findByEmail(email);

        if (orgWithSameEmail) {
            throw new OrgAlreadyExistsError();
        }

        // Get city and state by CEP (because there's no state and city field on Figma)
        const { city, state } = await getCityByCEP(cep);

        const password_hash = await hash(password, 6);

        const org = await this.repo.create({
            name,
            email,
            password_hash,
            whatsapp,
            cep,
            address,
            city,
            state,
            latitude: latitude ?? null,
            longitude: longitude ?? null,
        })

        return { org };

    }
}