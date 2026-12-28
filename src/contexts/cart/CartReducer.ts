import type { CartAction, CartState } from "./CartContext.types";

export const initialState: CartState = { items: [] };

// El reducer decide cómo cambia el carrito según la acción. Se usa useReducer porque hay varias
// acciones sobre el mismo estado y así toda la lógica queda en un lugar y se testea sin React.
// Función pura: mismo estado y acción, mismo resultado. No muta.
export function cartReducer(state: CartState, action: CartAction): CartState {
    switch (action.type) {
        case "ADD_ITEM_TO_CART": {
            const product = action.payload;
            const existing = state.items.find((item) => item.product.id === product.id);

            // No se puede superar el stock.
            if ((existing?.quantity ?? 0) >= product.stock) return state;

            if (existing) {
                return {
                    ...state,
                    items: state.items.map((item) =>
                        item === existing ? { product, quantity: item.quantity + 1 } : item
                    ),
                };
            }

            return { ...state, items: [...state.items, { product, quantity: 1 }] };
        }
        case "DECREMENT_QUANTITY":
            return {
                ...state,
                items: state.items
                    .map((item) =>
                        item.product.id === action.payload
                            ? { ...item, quantity: item.quantity - 1 }
                            : item
                    )
                    .filter((item) => item.quantity > 0),
            };
        case "REMOVE_ITEM_FROM_CART":
            return {
                ...state,
                items: state.items.filter((item) => item.product.id !== action.payload),
            };
        case "LOAD_CART": {
            // Conserva lo que se agregó mientras se cargaba.
            const added = state.items.filter(
                (item) => !action.payload.some((loaded) => loaded.product.id === item.product.id)
            );

            return { ...state, items: [...action.payload, ...added] };
        }
        case "REFRESH_CART":
            // Cambian precio y stock, no las cantidades. Lo que ya no existe se quita.
            return {
                ...state,
                items: state.items.flatMap((item) => {
                    const product = action.payload.get(item.product.id);

                    if (product === null) return [];
                    return [product ? { ...item, product } : item];
                }),
            };
        case "CLEAR_CART":
            return { ...state, items: [] };
        default:
            return state;
    }
}
