type Props = {
    name: string;
    price: number;
    category: string;
    // ZAHTEV 8: props quantity, onPlus, onMinus i onDelete
    quantity: number;
    onPlus: () => void;
    onMinus: () => void;
    onDelete: () => void;
};

export default function ProductCard(props: Props) {
    return (
        <div className="rounded-lg border p-4 shadow-sm">
            <h2 className="text-lg font-semibold">{props.name}</h2>
            <p className="text-sm text-gray-500">{props.category}</p>
            <p className="mt-2 font-bold">{props.price} RSD</p>
            {/* ZAHTEV 8: količina i tri dugmeta */}
            {props.quantity > 0 ? <p>Na stanju: {props.quantity}</p> : <p>Rasprodato</p>}
            <button onClick={props.onMinus} disabled={props.quantity === 0} className="border px-3">-</button>
            <button onClick={props.onPlus} className="border px-3">+</button>
            <button onClick={props.onDelete} className="border px-3">Obriši</button>
        </div>
    );
}
