import {connection} from "next/server"; // Nextjs
import {getCustomers} from "@/lib/customers";

export default async function Home() {

   await connection();
   const customers = await getCustomers()

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-8 text-center">
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
        De Molukse Koffer
      </h1>
      <p className="max-w-md text-lg text-foreground/70">
        Hier komt wat test data.
      </p>
        {customers.map(c => (
            <li key={c.id}>
                <strong>{c.name}</strong>
            </li>
        ))}
    </main>
  );
}
