# T08: rutas protegidas y header

## Qué se hizo y en qué orden
Dos guards, rutas anidadas, header según la sesión y tests.

## Cómo lo explica el profe
Lectura 6. Minuto del video: _completar en el repaso_.

## Líneas clave del código
- Los guards miran `loading`, después `user`, después `role`.
- `<Outlet />` dibuja la ruta hija cuando el guard deja pasar.
- `state.from` recuerda a dónde quería ir el visitante.

## Errores que aparecieron y cómo se resolvieron
Ninguno.

## Preguntas para repasar
1. ¿Por qué hay dos guards y no uno?
2. ¿Qué pasa si se miran el usuario y el rol antes que `loading`?
3. ¿El guard alcanza para proteger los datos? (No: para eso están las reglas.)
