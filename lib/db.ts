import { neon } from "@neondatabase/serverless";

export const sql = neon(process.env.DE_MOLUKSE_KOFFER_DATABASE_URL!);