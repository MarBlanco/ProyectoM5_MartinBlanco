# T07: páginas de ingreso y registro

## Qué se hizo y en qué orden
Mensajes de error, campo reutilizable, formulario común, dos páginas, rutas y tests.

## Cómo lo explica el profe
Lectura 6. Minuto del video: _completar en el repaso_.

## Líneas clave del código
- `AuthForm.tsx`: si ya hay usuario redirige a la página de origen (`location.state.from`).
- `authErrors.ts`: traduce códigos de Firebase a mensajes.

## Errores que aparecieron y cómo se resolvieron
Ninguno.

## Preguntas para repasar
1. ¿Qué son los inputs controlados?
2. ¿Por qué se valida la contraseña repetida en el cliente?
3. ¿Para qué sirve `event.preventDefault()`?
