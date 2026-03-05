import { env } from './src/env';
import { defineConfig } from "prisma/config";

const DATABASE_URL = env.DATABASE_URL;
if (!DATABASE_URL) {
  throw new Error("DATABASE_URL não definida no .env");
}

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations" },
  datasource: { url: DATABASE_URL },
});