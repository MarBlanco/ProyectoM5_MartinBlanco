import { Link, useParams } from "react-router-dom";

export function OrderSuccessPage() {
    const { orderId } = useParams();

    return (
        <main className="flex flex-col items-start gap-3">
            <h1>¡Compra confirmada!</h1>
            <p>
                Número de orden: <strong className="break-all">{orderId}</strong>
            </p>
            <Link to="/products" className="underline">
                Seguir comprando
            </Link>
        </main>
    );
}
