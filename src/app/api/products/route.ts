import { db } from "@/db";
import { categories, products } from "@/db/schema";
import { ProductDto } from "@/shared/types";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

// GET /api/products – svi proizvodi sa imenom kategorije, po nazivu
export async function GET() {
    const data: ProductDto[] = await db
        .select({
            id: products.id,
            name: products.name,
            price: products.price,
            category: categories.name,
            // ZAHTEV 4: polje quantity
            quantity: products.quantity,
        })
        .from(products)
        .innerJoin(categories, eq(products.categoryId, categories.id))
        .orderBy(products.name);

    return NextResponse.json(data);
}
