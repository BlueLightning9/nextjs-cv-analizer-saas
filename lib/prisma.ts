import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const prismaglobal = global as unknown as {prisma: PrismaClient};

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
});

const adapter = new PrismaPg(pool);

export const prisma = prismaglobal.prisma || new PrismaClient({
    adapter,
    log: ["query"]
});

if (process.env.NODE_ENV !== "production") {
    prismaglobal.prisma = prisma;
}