import { db } from "@/db";
import { products } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

type Params = { params: Promise<{ id: string }> };

// PATCH /api/products/[id]
export async function PATCH(req: Request, { params }: Params) {
    const { id } = await params;
    const { quantity } = (await req.json()) as { quantity: number };

    // ZAHTEV 5: neispravna količina (400), izmeniti količinu (200), proizvod ne postoji (404)

}

// DELETE /api/products/[id]
export async function DELETE(_req: Request, { params }: Params) {
    const { id } = await params;

    // ZAHTEV 6: obrisati proizvod (200), proizvod ne postoji (404)

}
