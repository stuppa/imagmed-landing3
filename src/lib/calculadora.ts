// Reglas de la calculadora de retorno (las usa el script de Calculadora.astro); sin dependencias para `pnpm test`.

/** Meses para recuperar la inversión, o null («—») si algún campo no es válido o falta la inversión o el ingreso. */
export const mesesRetorno = (inversion: number, ingreso: number, validos: boolean) =>
  validos && inversion > 0 && ingreso > 0 ? inversion / ingreso : null;

/**
 * Cifra del conteo animado (400 ms, ease-out) a los `ms` de empezar; siempre entre `desde` y `hasta`. El rAF trae la
 * hora del inicio del cuadro, que puede ser anterior a la del evento: sin acotar, k < 0 bajaba de `desde` (-17.3).
 */
export function conteo(desde: number, hasta: number, ms: number) {
  const k = Math.min(1, Math.max(0, ms / 400));
  return k < 1 ? desde + (hasta - desde) * (1 - (1 - k) ** 3) : hasta;
}
