type Props = {
    name: string;
    price: number;
    category: string;
    // ZAHTEV 8: props quantity, onPlus, onMinus i onDelete
};

export default function ProductCard(props: Props) {
    return (
        <div className="rounded-lg border p-4 shadow-sm">
            <h2 className="text-lg font-semibold">{props.name}</h2>
            <p className="text-sm text-gray-500">{props.category}</p>
            <p className="mt-2 font-bold">{props.price} RSD</p>
            {/* ZAHTEV 8: količina i tri dugmeta */}
        </div>
    );
}
