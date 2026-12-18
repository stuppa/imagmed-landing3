# Reels editables desde el admin

**Para qué:** que quien entre al admin (Damian) cambie los reels de la portada sin pedir un deploy.

## Alcance

- Los 4 lugares de hoy, fijos: Servicio técnico 1 y 2, Testimonio (con cita y quién la dice) y Preguntas frecuentes.
- En cada uno se cambia el título y el video; en el testimonio, además, la cita y la fuente.
- La vista de 6 s empieza en el segundo que se elija (0 por defecto): muchos reels abren con una transición (el de AGFA
  abre con un destello rojo) y las vistas de fábrica tampoco empiezan en 0. La portada es su primer cuadro visible.
- Fuera: agregar o quitar lugares (el diseño de las secciones está hecho para 4), ocultar un reel.

## Enfoques considerados

1. **Recorte en el navegador del admin con mediabunny (elegido).** Copia los cuadros de los primeros 6 s sin
   recomprimir: la misma calidad que las vistas de hoy. Solo se carga en el admin.
2. Sin vista previa aparte: la portada reproduce el MP4 completo sin sonido y regresa a 0 a los 6 s. Menos trabajo,
   pero el navegador descarga más de 6 s por adelantado y eso gasta la transferencia de Supabase.
3. Recortar en el servidor con ffmpeg: un binario de ~70 MB en la función, lenta y con el límite de 4.5 MB de Vercel.

## Cómo

- Tabla `reels` (`lugar` como llave: `servicio-1`, `servicio-2`, `testimonio`, `faq`) con título, cita, fuente y
  `video` (jsonb: MP4 completo, vista de 6 s, portada y duración en segundos). Sin fila, o con `video` nulo, el lugar
  usa lo de `src/data/reels.ts` y los archivos de `public/reels` (servidos por Vercel). Si la tabla no se puede leer, la
  portada sigue con esos valores: un reel nunca tumba la página.
- Bucket público `videos` (MP4 y WebP/JPG, hasta 50 MB, el máximo del plan gratis); sube y borra solo el admin.
- Subida: al guardar, el navegador del admin valida el MP4 (H.264, ≤ 50 MB), lee la duración, saca la vista y la portada (primer
  cuadro visible de la vista, 640 px), pide al servidor URLs firmadas (solo con sesión de admin) y sube los 3 archivos directo a
  Supabase (Vercel no acepta más de 4.5 MB). Después el formulario guarda las rutas; el servidor valida su forma, borra
  los archivos anteriores y borra la caché del sitio. Si el guardado falla, se borran los recién subidos.
- La landing lee los reels de `Astro.locals.sitio`, así la vista previa por fecha del admin también los muestra.

## Riesgo conocido

Los videos nuevos se sirven desde Supabase (plan gratis: ~5 GB de transferencia al mes, junto con las fotos). Si el
tráfico crece, Supabase Pro o mover los videos.
