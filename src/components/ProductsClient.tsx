"use client";

import ProductCard from "@/components/ProductCard";
import { ProductDto } from "@/shared/types";
import { useEffect, useState } from "react";

export default function ProductsClient() {
    // ZAHTEV 7: stanja products i loading
    const [products, setProducts] = useState<ProductDto[]>([]);
    const [loading, setLoading] = useState(true);

    const handleLoad = async () => {
        // ZAHTEV 7: učitati proizvode sa GET /api/products
        const res = await fetch("/api/products");
        const data = await res.json();
        setProducts(data);
        setLoading(false);
    };

    const changeQuantity = async (id: string, quantity: number) => {
        // ZAHTEV 8: poslati novu količinu, pa ponovo učitati proizvode
        await fetch(`/api/products/${id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ quantity }),
        });
        handleLoad();
    };

    const deleteProduct = async (id: string) => {
        // ZAHTEV 8: obrisati proizvod, pa ponovo učitati proizvode
        await fetch(`/api/products/${id}`, { method: "DELETE" });
        handleLoad();
    };

    useEffect(() => {
        // ZAHTEV 7: pozvati handleLoad
        handleLoad();
    }, []);

    return (
        <div>
            {/* ZAHTEV 7: tekst dok se proizvodi učitavaju i tekst kada ih nema */}
            {loading && <p>Učitavanje...</p>}
            {!loading && products.length === 0 && <p>Nema proizvoda.</p>}
            {/* ZAHTEV 8: prikazati svaki proizvod komponentom ProductCard */}
            {products.map((p) => (
                <ProductCard
                    key={p.id}
                    name={p.name}
                    price={p.price}
                    category={p.category}
                    quantity={p.quantity}
                    onPlus={() => changeQuantity(p.id, p.quantity + 1)}
                    onMinus={() => changeQuantity(p.id, p.quantity - 1)}
                    onDelete={() => deleteProduct(p.id)}
                />
            ))}
        </div>
    );
}
