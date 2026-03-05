export class OrgAlreadyExistsError extends Error {
    constructor() {
        super("Already exists an org with this email.")
    }
}