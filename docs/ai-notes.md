# Notas de uso de IA

Borrador de la bitácora del README. Cada entrada: lo que pregunté, lo que aprendí y lo que decidí. La columna "Qué aprendí" la escribo yo con mis palabras.

| Fecha | Tema | Lo que pregunté | Respuesta de la IA | Qué aprendí | Decisión |
|---|---|---|---|---|---|
| 2026-12-23 | Planificación | "Podés generar un spec driven para tener todas las especificaciones del proyecto, separado en sprints y tickets" | Especificación con criterios de aceptación, arquitectura, decisiones y sprints | _completar_ | Trabajar ticket por ticket, con una rama por ticket |
| 2026-12-23 | Validación técnica | "Si la versión más nueva de React te permite hacer todo, lo hacemos con esa" | Las librerías del proyecto soportan React 19; la consigna dice 18 | _completar_ | React 19, aclarado en el README |
| 2026-12-23 | Seguridad | "Alguien malicioso podría bajar stock por fuera de la app: ¿qué medidas vas a tomar?" | Comparó una función del servidor con una transacción en el front | _completar_ | Transacción en el front y límite documentado |
| 2026-12-23 | Debugging | "Seguimos con el Sprint 2" | Al probar en el navegador, el filtro por categoría fallaba por un índice compuesto faltante, y un error en "Cargar más" borraba la lista | _completar_ | Versionar el índice y mostrar la pantalla de error solo si no hay productos |
| 2026-12-23 | Diseño | "Seguimos con el Sprint 3" | Carrito con reducer y persistencia, checkout con transacción y reintento con el mismo id de orden | _completar_ | Guardar en el carrito solo producto y cantidad; precio y stock se leen de la base |
| 2026-12-23 | Code review | "Alineá el proyecto a las lecturas y sobre todo a los videos" | Comparó el código con las clases y reescribió estructura, nombres y contratos sin cambiar lo que pide la consigna | _completar_ | Seguir los contratos del profe (ADR-011) |
| 2026-12-23 | Arquitectura y seguridad | "Seguí con el Sprint 4" | Panel admin como en la clase; la función de S3 además verifica sesión y rol, y las transiciones de órdenes se repiten en las reglas | _completar_ | Validar en el servidor y en las reglas, no solo en la interfaz |
| 2026-12-23 | Testing y performance | "Seguí con el Sprint 5" | Test del flujo de compra con providers reales, carga por rutas y librerías separadas para sacar el aviso de tamaño | _completar_ | Mockear solo lo que sale a la red; no publicar sin rotar la clave y configurar S3 |
