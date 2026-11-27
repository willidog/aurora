# Aurora (etapas 1 a 5)

PWA de crecimiento personal. Esta etapa incluye: estructura base, tema (claro/oscuro),
mascota Tochi, maqueta del dashboard, manifest y Service Worker offline.

Etapa 2: lógica de rachas en `src/lib/streak.ts` y `src/lib/dates.ts`, con tests en `streak.test.ts`
(`npm test`). Los reinicios nunca borran el total de días de progreso.

Etapa 3: registro diario (`/log`), calendario (`/calendar`) y guardado local cifrado
(`src/lib/vault.ts`, AES-GCM, IndexedDB). Los datos no salen del dispositivo.

Etapa 4: logros (`/achievements`, `src/lib/achievements.ts`) y evolución de Tochi por total de
días de progreso (7, 30, 100). Un tropiezo nunca hace retroceder a Tochi ni quita medallas.

Etapa 5: rutinas por día (`/move`), bienestar con ánimo, energía, sueño y metas pequeñas (`/wellbeing`)
y respiración guiada de 2 minutos (`/calm`, botón "Necesito un momento"). Los textos nuevos están
solo en español; la traducción al inglés y el selector de idioma llegan en la etapa 6.

## Uso
    npm install
    npm run dev        # http://localhost:3000
    npm run build && npm start   # el Service Worker solo se registra en producción

## Próximas etapas
2 rachas (lógica + tests) · 3 registro y calendario · 4 logros y mascota · 5 rutinas y bienestar
6 privacidad (PIN, exportar/borrar) · 7 backend opcional · 8 pruebas y accesibilidad
