# T06: AuthContext con Firebase Auth

## Qué se hizo y en qué orden
Tipos, servicio, contexto (cuatro archivos) y tests. Es el orden del profe: types, service, context, UI.

## Cómo lo explica el profe
Lectura 6 (autenticación y roles). Minuto del video: _completar en el repaso_.

## Líneas clave del código
- `auth.service.ts`: `readProfile` solo lee; `ensureProfile` crea el documento si no existe.
- `AuthProvider.tsx`: `loading` empieza en `true`; `busy` evita que el listener pise un registro en curso.

## Errores que aparecieron y cómo se resolvieron
En un registro, Firebase avisa que hay sesión antes de que exista `users/{uid}`. Por eso el listener se ignora mientras dura la acción.

## Preguntas para repasar
1. ¿Por qué el rol está en Firestore y no en Firebase Auth?
2. ¿Qué pasaría si `loading` empezara en `false`?
3. ¿Por qué hay un `try/catch` al leer el perfil?
