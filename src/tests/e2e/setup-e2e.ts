import { execSync } from 'node:child_process'
import { config } from 'dotenv'

// Load the test database
config({ path: '.env.test' })

// Each e2e file executes setupFiles.
if (!process.env.__E2E_DB_RESET__) {
    process.env.__E2E_DB_RESET__ = 'true'

    execSync('yarn prisma migrate reset --force', {
        stdio: 'inherit',
        env: { ...process.env },
    })
}