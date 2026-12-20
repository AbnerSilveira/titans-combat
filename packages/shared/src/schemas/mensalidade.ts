import { z } from 'zod';

/** Mês de referência no formato AAAA-MM. */
export const competenciaSchema = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/);

export const mensalidadeSchema = z.object({
  id: z.string(),
  academiaId: z.string(),
  alunoId: z.string(),
  competencia: competenciaSchema,
  valorCentavos: z.number().int().nonnegative(),
  vencimento: z.iso.date(),
  pagoEm: z.iso.date().nullable(),
});
export type Mensalidade = z.infer<typeof mensalidadeSchema>;

/** Status calculado, não salvo: depende da data de hoje. */
export type StatusMensalidade = 'paga' | 'em-aberto' | 'atrasada';

export function statusDaMensalidade(
  m: Pick<Mensalidade, 'vencimento' | 'pagoEm'>,
  hoje: string,
): StatusMensalidade {
  if (m.pagoEm) return 'paga';
  return m.vencimento < hoje ? 'atrasada' : 'em-aberto';
}
