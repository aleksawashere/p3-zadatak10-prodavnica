// oblici podataka koje vraćaju rute – koriste ih i rute i komponente
export type ProductDto = {
    id: string;
    name: string;
    price: number;
    category: string;
    // ZAHTEV 4: polje quantity
    quantity: number;
};
