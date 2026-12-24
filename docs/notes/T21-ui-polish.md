# T21: pulido de interfaz y accesibilidad

## Qué se hizo y en qué orden
Foco visible, teclado en el modal, sección actual en el menú, filtros ordenados en pantallas chicas, imagen en las tarjetas del catálogo. Revisión a 360 y 1280 px.

## Cómo lo explica el profe
Lectura 3: componentes reutilizables y Tailwind.

## Líneas clave del código
- `:focus-visible` muestra el foco al navegar con teclado.
- El modal toma el foco al abrir, lo devuelve al cerrar y se cierra con Escape.
- `NavLink` recibe `isActive` para marcar la sección.
- Mobile-first: las clases sin prefijo son para celular; `sm:` y `md:` agregan.

## Errores que aparecieron y cómo se resolvieron
El catálogo no mostraba la imagen del producto en la tarjeta: se agregó.

## Preguntas para repasar
1. ¿Qué significa mobile-first en Tailwind?
2. ¿Por qué un modal tiene que mover el foco?
