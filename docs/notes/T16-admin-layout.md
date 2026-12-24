# T16: layout del panel

## Qué se hizo y en qué orden
`AdminSidebar`, `AdminLayout` y rutas anidadas bajo `/admin`, fuera del layout de la tienda.

## Cómo lo explica el profe
Lectura 7. Video 7: rutas anidadas (m63).

## Líneas clave del código
- `ProtectedAdminRoute` > `AdminLayout` > páginas: el guard y el layout se escriben una sola vez.
- `index` redirige `/admin` a `products`.

## Errores que aparecieron y cómo se resolvieron
Ninguno.

## Preguntas para repasar
1. ¿Para qué sirve `<Outlet />`?
2. ¿Por qué el panel queda fuera de `MainLayout`?
