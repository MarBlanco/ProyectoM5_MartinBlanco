# Registro de decisiones

Sirve para la defensa: cada decisión con su motivo y lo que se descartó.

| ID | Decisión | Estado | Motivo | Alternativa descartada |
|---|---|---|---|---|
| ADR-001 | React 19 (19.3.1) | Aceptada | Última versión estable; el profe usa esa en clase (video 4); React Router 7 y Testing Library la soportan; el proyecto ya la usa. Se asume que la consigna (dice 18) quedó desactualizada; se aclara en el README | Bajar a React 18 para seguir el texto literal |
| ADR-002 | Context + `useReducer` | Aceptada | Lo pide la consigna; el estado global es chico y no hace falta una dependencia | Redux, Zustand |
| ADR-003 | Presigned URL para subir imágenes | Aceptada | Las claves quedan en el servidor y el archivo no pasa por la función | Subir desde el front; subir a través de la función |
| ADR-004 | Copia de ítems dentro de la orden | Aceptada | El historial no cambia si cambia el catálogo | Guardar solo `productId` |
| ADR-005 | Rol en `users/{uid}` | Aceptada | Simple y suficiente; lo usa la lectura 6 | Custom claims |
| ADR-006 | Carrito en `localStorage` y en `carts/{uid}` | Aceptada | La lectura 5 usa `localStorage`; la entrega final pide nube por usuario | Solo `localStorage` |
| ADR-007 | `onSnapshot` solo en órdenes del admin | Aceptada | La rúbrica lo pide; la lectura lo limita a vistas en vivo | Usarlo en el catálogo |
| ADR-008 | ID de orden generado antes de escribir | Aceptada | Un reintento encuentra la orden ya creada y no vuelve a descontar stock | `addDoc` en cada intento |
| ADR-009 | Checkout con `runTransaction` en el front | Aceptada | Es como lo hace el profe; orden y stock quedan juntos. Trabajo académico sin plata real: se acepta que un usuario con sesión pueda bajar stock o alterar precios por fuera de la app, y se documenta en el README | Función serverless con Firebase Admin que crea la orden: más segura, queda como mejora |
| ADR-010 | Estructura de contextos y rutas como en clase | Aceptada | Facilita estudiar y defender con los videos | Organización por features |
| ADR-011 | Estructura, nombres y contratos como en las clases en vivo | Aceptada | Es lo que se estudia para la defensa y para el cambio en vivo | Mantener nombres y contratos propios |
