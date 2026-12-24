# T20: órdenes del admin

## Qué se hizo y en qué orden
Tabla de transiciones, escucha en vivo y cambio de estado en el servicio, `adminOrders` en el contexto, `AdminOrderList`, reglas, índice y tests.

## Cómo lo explica el profe
Lectura 8. Video 8: tipos y servicio, contexto `orders/`, transiciones y `AdminOrderList`. `onSnapshot` lo propone como extra; acá lo pide la especificación (AC-47).

## Líneas clave del código
- `onSnapshot` devuelve la función para cortar; el `useEffect` la retorna.
- La lista no se actualiza a mano: la escucha trae el cambio.
- Las transiciones se repiten en `firestore.rules`: la interfaz sola no protege.

## Errores que aparecieron y cómo se resolvieron
Ninguno.

## Límites conocidos
Cancelar una orden no repone el stock.

## Preguntas para repasar
1. ¿Qué diferencia hay entre `getDocs` y `onSnapshot`?
2. ¿Por qué hay que cortar la escucha al salir de la pantalla?
3. ¿Qué pasa si alguien cambia el estado sin usar la app?
