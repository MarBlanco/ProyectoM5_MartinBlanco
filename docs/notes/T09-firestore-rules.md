# T09: reglas de Firestore para users y products

## Qué se hizo y en qué orden
`firestore.rules` y `firebase.json`. Las reglas se publican desde la consola de Firebase (Firestore, Reglas).

## Cómo lo explica el profe
Lecturas 2, 6 y 7. Minuto del video: _completar en el repaso_.

## Líneas clave del código
- `role == 'customer'` al crear: nadie se registra como admin.
- `affectedKeys().hasOnly([...])`: limita qué campos cambian.

## Errores que aparecieron y cómo se resolvieron
El ejemplo de la lectura 7 bloquea toda escritura en `users` y rompería el registro.

## Pendiente
Publicar y probar con un usuario no admin. No se probó con emulador.

## Preguntas para repasar
1. ¿Por qué hacen falta reglas si ya hay rutas protegidas?
2. ¿Qué puede hacer un usuario con sesión sobre un producto?
