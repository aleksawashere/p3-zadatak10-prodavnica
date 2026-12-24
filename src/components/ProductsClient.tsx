"use client";

import ProductCard from "@/components/ProductCard";
import { ProductDto } from "@/shared/types";
import { useEffect, useState } from "react";

export default function ProductsClient() {
    const [products, setProducts] = useState<ProductDto[]>([]);
    const [loading, setLoading] = useState(true);
    const [reload, setReload] = useState(0);

    useEffect(() => {
        const loadProducts = async () => {
            const res = await fetch("/api/products");
            const data = await res.json();
            setProducts(data);
            setLoading(false);
        };
        loadProducts();
    }, [reload]);

    const changeQuantity = async (id: string, quantity: number) => {
        await fetch(`/api/products/${id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ quantity }),
        });
        setReload(reload + 1);
    };

    const deleteProduct = async (id: string) => {
        await fetch(`/api/products/${id}`, { method: "DELETE" });
        setReload(reload + 1);
    };

    if (loading) return <p>Učitavanje...</p>;
    if (products.length === 0) return <p>Nema proizvoda.</p>;

    return (
        <div className="grid gap-4 sm:grid-cols-2">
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
