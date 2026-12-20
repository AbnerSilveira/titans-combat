import { z } from 'zod';

/** 0 = domingo ... 6 = sábado (mesmo padrão do Date do JavaScript). */
export const diaSemanaSchema = z.number().int().min(0).max(6);

export const aulaSchema = z.object({
  id: z.string(),
  academiaId: z.string(),
  diaSemana: diaSemanaSchema,
  inicio: z.string().regex(/^\d{2}:\d{2}$/),
  fim: z.string().regex(/^\d{2}:\d{2}$/),
  modalidade: z.string().min(1),
  professor: z.string().min(1),
  publico: z.string().optional(),
});
export type Aula = z.infer<typeof aulaSchema>;

export const NOMES_DIAS = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'] as const;
