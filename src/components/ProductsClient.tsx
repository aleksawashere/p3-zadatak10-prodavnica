"use client";

import ProductCard from "@/components/ProductCard";
import { ProductDto } from "@/shared/types";
import { useEffect, useState } from "react";

export default function ProductsClient() {
    // ZAHTEV 7: stanja products i loading

    const handleLoad = async () => {
        // ZAHTEV 7: učitati proizvode sa GET /api/products

    };

    const changeQuantity = async (id: string, quantity: number) => {
        // ZAHTEV 8: poslati novu količinu, pa ponovo učitati proizvode

    };

    const deleteProduct = async (id: string) => {
        // ZAHTEV 8: obrisati proizvod, pa ponovo učitati proizvode

    };

    useEffect(() => {
        // ZAHTEV 7: pozvati handleLoad

    }, []);

    return (
        <div>
            {/* ZAHTEV 7: tekst dok se proizvodi učitavaju i tekst kada ih nema */}
            {/* ZAHTEV 8: prikazati svaki proizvod komponentom ProductCard */}
        </div>
    );
}
