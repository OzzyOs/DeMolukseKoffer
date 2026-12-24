import { PrismaClient } from "./generated/prisma/client"
import { PrismaNeon } from "@prisma/adapter-neon";

// Define what database to use
const adapter = new PrismaNeon({
    connectionString: process.env.DE_MOLUKSE_KOFFER_DATABASE_URL,
});

// A place in the application memory after hot-reloading through Next.js
const globalForPrisma = global as unknown as { prisma: PrismaClient };

// Use an existing client when there is one and if not create a new client
export const prisma = globalForPrisma.prisma || new PrismaClient({ adapter });

// In and during development save the client for next session
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

export default prisma;