type Props = {
    name: string;
    price: number;
    category: string;
    quantity: number;
    onPlus: () => void;
    onMinus: () => void;
    onDelete: () => void;
};

export default function ProductCard({ name, price, category, quantity, onPlus, onMinus, onDelete }: Props) {
    return (
        <div className="rounded-lg border p-4 shadow-sm">
            <h2 className="text-lg font-semibold">{name}</h2>
            <p className="text-sm text-gray-500">{category}</p>
            <p className="mt-2 font-bold">{price} RSD</p>
            {quantity > 0 ? <p>Na stanju: {quantity}</p> : <p className="text-red-700">Rasprodato</p>}
            <div className="mt-3 flex gap-2">
                <button onClick={onMinus} disabled={quantity === 0} className="rounded border px-3 py-1 disabled:opacity-40">-</button>
                <button onClick={onPlus} className="rounded border px-3 py-1">+</button>
                <button onClick={onDelete} className="rounded border border-red-300 px-2 py-1 text-sm text-red-700">Obriši</button>
            </div>
        </div>
    );
}
