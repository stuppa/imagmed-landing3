// Reels de fábrica de la portada (@imagmednacional), uno por lugar: se usan mientras el admin no cambie ese lugar
// (tabla «reels») o si la tabla no se puede leer. Cada uno son tres archivos en public/reels:
//   {archivo}.mp4        el reel tal cual se descargó (ya trae el índice al principio, así empieza a verse antes de bajar todo)
//   {archivo}-vista.mp4  6 s del original recortados sin recomprimir y sin audio (0.9–1.5 MB): a este tamaño, recomprimida
//                        o más chica se nota borrosa
//   {archivo}.webp       el primer cuadro de la vista, a 640 px
// Los que se suben desde el admin siguen la misma receta (src/pages/admin/reels).
import type { Lugar } from '../lib/contenido';

export const reelsDeFabrica: Record<
  Lugar,
  { archivo: string; titulo: string; segundos: number; cita: string; fuente: string }
> = {
  'servicio-1': {
    archivo: 'servicio-agfa',
    titulo: 'Reparación de un digitalizador AGFA CR 75.0',
    segundos: 95,
    cita: '',
    fuente: '',
  },
  'servicio-2': {
    archivo: 'servicio-rayos-x',
    titulo: 'Servicio técnico a equipos de rayos X',
    segundos: 64,
    cita: '',
    fuente: '',
  },
  testimonio: {
    archivo: 'testimonio-rayos-x',
    titulo: 'Testimonio médico: instalación de sala de rayos X digital',
    segundos: 42,
    // Textual, del segundo 13 del reel.
    cita: 'Un equipo muy bonito, muy completo, de muy buena calidad.',
    fuente: 'Médico que recibió su sala de rayos X digital Mindray',
  },
  faq: { archivo: 'demo-ultrasonido', titulo: 'Ultrasonido portátil Mindray en acción', segundos: 15, cita: '', fuente: '' },
};
