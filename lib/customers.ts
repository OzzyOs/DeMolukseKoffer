import "server-only"; // Nextjs
import { sql } from "@/lib/db";

export type Customers = {
    id: number;
    name: string;
    email: string;
    image_url: string;
}

// Test endpoint
export async function getCustomers(){
    return (await sql` SELECT id, name, email, image_url FROM customers ORDER BY id`) as Customers[];
}

