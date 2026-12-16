// Barra de confianza bajo el hero. Cada elemento vacío no se renderiza.
import { conteo } from '../lib/contenido';

export const confianza = {
  // El número es el de marcas con al menos un producto a la vista en el sitio (Confianza.astro).
  frase: (marcas: number) => `Distribuidor autorizado de ${conteo(marcas, 'marca')}`,
  lineas: 'Ultrasonido, rayos X, tomografía y densitometría',
  // TODO: confirmar con el cliente. Solo certificaciones vigentes y comprobables, p. ej. ['Nombre de la certificación'].
  certificaciones: [] as string[],
  // Cifras dadas por el cliente en el cuestionario (oct 2026).
  cifras: [
    { valor: '+10', etiqueta: 'años de experiencia' },
    { valor: '+1,000', etiqueta: 'equipos instalados en México' },
  ] as { valor: string; etiqueta: string }[],
};
