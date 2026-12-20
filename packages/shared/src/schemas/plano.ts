import { z } from 'zod';

export const planoSchema = z.object({
  id: z.string(),
  academiaId: z.string(),
  nome: z.string().min(1),
  /** Valor em centavos, pra não ter erro de arredondamento com dinheiro. */
  valorCentavos: z.number().int().nonnegative(),
  aulasPorSemana: z.number().int().positive().nullable(),
});
export type Plano = z.infer<typeof planoSchema>;
