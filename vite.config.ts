import { defineConfig } from 'vitest/config'
import tsconfigPaths from 'vite-tsconfig-paths'

export default defineConfig({
    plugins: [tsconfigPaths()],
    test: {
        dir: 'src',
        projects: [
            {
                extends: true,
                test: {
                    name: 'unit',
                    dir: 'src/tests/unit',
                },
            },
            {
                extends: true,
                test: {
                    name: 'e2e',
                    dir: 'src/tests/e2e',

                    // The setup only runs on E2E (load .env.test / reset DB, etc.)
                    setupFiles: ['./src/tests/e2e/setup-e2e.ts'],

                    // Prevents file parallelism and test concurrency
                    fileParallelism: false,
                    sequence: {
                        concurrent: false,
                    },
                },
            },
        ],
    },
})