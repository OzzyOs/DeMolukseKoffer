// BetterAuth Configuration File
import { betterAuth } from "better-auth";
import { Pool } from "@neondatabase/serverless";

export const auth = betterAuth({
    database: new Pool ({
        connectionString: process.env.DE_MOLUKSE_KOFFER_DATABASE_URL,
    }),
    emailAndPassword: { enabled: true }
})