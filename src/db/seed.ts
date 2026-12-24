import { db } from "./index";
import { categories, products } from "./schema";

const CATEGORY_IDS = {
    LAPTOPOVI: "00000000-0000-0000-0000-000000000e01",
    TELEFONI: "00000000-0000-0000-0000-000000000e02",
    OPREMA: "00000000-0000-0000-0000-000000000e03",
} as const;

await db.insert(categories).values([
    { id: CATEGORY_IDS.LAPTOPOVI, name: "Laptopovi" },
    { id: CATEGORY_IDS.TELEFONI, name: "Telefoni" },
    { id: CATEGORY_IDS.OPREMA, name: "Oprema" },
]).onConflictDoNothing();

await db.insert(products).values([
    { id: "00000000-0000-0000-0000-000000000a01", name: "Lenovo ThinkPad", price: 120000, categoryId: CATEGORY_IDS.LAPTOPOVI },
    { id: "00000000-0000-0000-0000-000000000a02", name: "Samsung Galaxy", price: 65000, categoryId: CATEGORY_IDS.TELEFONI },
    { id: "00000000-0000-0000-0000-000000000a03", name: "Miš Logitech", price: 2500, categoryId: CATEGORY_IDS.OPREMA },
]).onConflictDoNothing();

process.exit(0);
