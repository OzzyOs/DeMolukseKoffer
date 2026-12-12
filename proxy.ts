import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
    return NextResponse.next(); // Laat elke request voor nu even door, dit bestand mag niet leeg zijn.
}