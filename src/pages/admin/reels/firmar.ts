// URLs firmadas para que el navegador del admin suba un reel directo al bucket «videos»: Vercel no acepta más de
// 4.5 MB por petición y un reel pesa hasta 50 MB. Solo llega aquí una sesión de admin con 2FA (middleware) y Supabase
// vuelve a exigirla (RLS: «admin sube videos»). Cada URL sirve 2 horas y para una sola ruta.
import type { APIRoute } from 'astro';
import { BUCKET_VIDEOS } from '../../../lib/supabase';

export const POST: APIRoute = async ({ locals, request }) => {
  const { portada } = (await request.json().catch(() => ({}))) as { portada?: string };
  const id = crypto.randomUUID();
  const rutas = {
    completo: `reels/${id}.mp4`,
    vista: `reels/${id}-vista.mp4`,
    // Safari no exporta WebP desde un canvas: ahí la portada va en JPG.
    portada: `reels/${id}.${portada === 'jpg' ? 'jpg' : 'webp'}`,
  };
  try {
    const firmas = await Promise.all(
      Object.entries(rutas).map(async ([clave, ruta]) => {
        const { data, error } = await locals.supabase.storage.from(BUCKET_VIDEOS).createSignedUploadUrl(ruta);
        if (error) throw error;
        return [clave, { ruta, url: data.signedUrl }];
      }),
    );
    return Response.json(Object.fromEntries(firmas));
  } catch (e) {
    console.error('No se pudo firmar la subida del reel', e);
    return Response.json({ error: 'No se pudo preparar la subida. Vuelve a entrar al admin e intenta de nuevo.' }, { status: 500 });
  }
};
