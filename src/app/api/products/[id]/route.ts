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
    if (!Number.isInteger(quantity) || quantity < 0) {
        return NextResponse.json({ error: "Količina mora biti ceo broj, 0 ili veći" }, { status: 400 });
    }

    const [product] = await db
        .update(products)
        .set({ quantity })
        .where(eq(products.id, id))
        .returning();

    if (!product) {
        return NextResponse.json({ error: "Proizvod ne postoji" }, { status: 404 });
    }
    return NextResponse.json(product);
}

// DELETE /api/products/[id]
export async function DELETE(_req: Request, { params }: Params) {
    const { id } = await params;

    // ZAHTEV 6: obrisati proizvod (200), proizvod ne postoji (404)
    const [product] = await db
        .delete(products)
        .where(eq(products.id, id))
        .returning();

    if (!product) {
        return NextResponse.json({ error: "Proizvod ne postoji" }, { status: 404 });
    }
    return NextResponse.json({ id });
}
