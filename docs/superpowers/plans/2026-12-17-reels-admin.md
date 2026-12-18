# Reels editables desde el admin: plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans. Steps use checkbox (`- [ ]`) syntax.

**Goal:** cambiar título, video y cita de los 4 reels de la portada desde /admin/reels.

**Architecture:** tabla `reels` con lo editado; lo que falte sale de `src/data/reels.ts` y `public/reels`. El navegador
del admin recorta la vista con mediabunny y sube directo a un bucket `videos` con URLs firmadas por el servidor.

**Tech Stack:** Astro 7, Supabase (Postgres + Storage), Drizzle (esquema/migraciones), mediabunny (solo admin).

**Spec:** `docs/superpowers/specs/2026-12-17-reels-admin-design.md`

## Global Constraints

- Lugares fijos: `servicio-1`, `servicio-2`, `testimonio`, `faq`.
- MP4 H.264, máximo 50 MB; vista = 6 s desde el segundo elegido, sin audio y sin recomprimir; portada = su primer cuadro
  visible a 640 px.
- Vercel: nada de más de 4.5 MB pasa por el servidor.
- Si la tabla no se puede leer, la portada usa los valores de `src/data/reels.ts`.

## Review Focus

- Video HEVC o .mov del iPhone: el admin lo rechaza con un mensaje claro antes de subir.
- Reel de menos de 6 s: la vista dura lo que dure el reel.
- Guardar solo el título (sin video nuevo): conserva el video actual.
- Falla al guardar después de subir: los archivos nuevos se borran.
- Rutas inventadas en el formulario: el servidor solo acepta `reels/<uuid>…` del bucket.

---

### Task 1: Datos — tabla, bucket y lectura en el sitio

**Files:** `src/db/esquema.ts`, `supabase/migrations/*_reels.sql` (generada + permisos y bucket a mano),
`src/lib/contenido.ts` (+ test), `src/lib/sitio.ts`, `src/data/reels.ts`.

**Interfaces:**
- Produces: `type Lugar = 'servicio-1' | 'servicio-2' | 'testimonio' | 'faq'`; `interface VideoReel { completo: string;
  vista: string; portada: string; segundos: number }` (rutas del bucket); `duracionTexto(segundos: number): string`
  ('1:35'); `videoValido(x: unknown): VideoReel | null`; `Sitio.reels: Record<Lugar, ReelVista>` con
  `ReelVista = { titulo; duracion; completo; vista; portada; cita; fuente }` (URLs listas).

- [ ] Tests en `contenido.test.ts`: `duracionTexto(95) === '1:35'`, `duracionTexto(42) === '0:42'`;
  `videoValido` acepta rutas `reels/<uuid>.mp4`, `reels/<uuid>-vista.mp4`, `reels/<uuid>.webp|jpg` y rechaza `../x`,
  otra carpeta o segundos ≤ 0.
- [ ] Implementar, `pnpm test` en verde.
- [ ] Tabla en el esquema, `pnpm db:generar`, migración propia con revoke/grant como en «extras», bucket `videos`
  (público, 52428800 bytes, `video/mp4`, `image/webp`, `image/jpeg`) y políticas de insert/select/delete para el admin.
- [ ] `cargarSitio` lee `reels` (error → sin filas) y arma `reels` con los valores por defecto por lugar.
- [ ] Commit.

### Task 2: Landing con los reels del sitio

**Files:** `src/components/Reel.astro`, `src/components/Inicio.astro`.

- [ ] `Reel` recibe `completo`, `vista`, `portada` (URLs) en lugar de `id`; `Inicio` usa `Astro.locals.sitio.reels`.
- [ ] `pnpm build` y la portada en local se ve igual que antes (mismos 4 reels y cita).
- [ ] Commit.

### Task 3: Admin /admin/reels

**Files:** `src/pages/admin/reels/index.astro`, `src/pages/admin/reels/firmar.ts`, `src/layouts/Admin.astro` (menú),
`package.json` (mediabunny).

- [ ] `firmar.ts` (POST): devuelve `{ completo, vista, portada }`, cada uno `{ ruta, url }` de
  `createSignedUploadUrl` bajo `reels/<uuid>`.
- [ ] Página: un formulario por lugar (título; cita y fuente en el testimonio; archivo). Al enviar con archivo, el
  script valida (MP4, H.264, ≤ 50 MB), recorta y saca portada, firma, sube con PUT y llena el campo oculto `video`.
- [ ] Servidor: `videoValido`, upsert de la fila, borra los archivos anteriores (`sobrantes`), los nuevos van a
  `subidas` para limpiarse si algo falla.
- [ ] Probar en local contra el Supabase falso (ver memoria e2e-admin-local), nunca contra producción.
- [ ] Commit.
