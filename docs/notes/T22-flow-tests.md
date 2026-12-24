# T22: tests de flujo

## Qué se hizo y en qué orden
Test del recorrido completo de compra con los providers reales y tests de `products.service`. Los permisos ya estaban cubiertos en `routes.test.tsx`.

## Cómo lo explica el profe
Lectura 9. Video 9: probar primero el dinero, después la autorización, después la interfaz; cobertura cerca de 80 %.

## Líneas clave del código
- Se mockean los servicios (lo que sale a la red); providers y reducer son reales.
- Los tests buscan por rol y texto visible, como lo ve el usuario.

## Errores que aparecieron y cómo se resolvieron
Ninguno.

## Preguntas para repasar
1. ¿Por qué mockear los servicios y no los contextos?
2. ¿Qué detecta un test de flujo que no detecta uno del reducer?
