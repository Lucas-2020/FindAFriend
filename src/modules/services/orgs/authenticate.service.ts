import { compare } from "bcryptjs";
import type { OrgRepository } from "../../repositories/org.repository";
import { InvalidCredentialsError } from "../errors/invalid-credentials.error";
import type { Org } from "@prisma/client";

interface ServiceRequest {
    email: string
    password: string
}

interface ServiceResponse {
    org: Org
}

export class AuthenticateService {
    constructor(private repo: OrgRepository) { }

    async execute({ email, password }: ServiceRequest): Promise<ServiceResponse> {
        const org = await this.repo.findByEmail(email);

        if (!org) {
            throw new InvalidCredentialsError();
        }

        const doesPasswordMatches = await compare(password, org.password_hash);

        if (!doesPasswordMatches) {
            throw new InvalidCredentialsError();
        }

        return { org };
    }

}