import { z } from 'zod';

export const avisoSchema = z.object({
  id: z.string(),
  academiaId: z.string(),
  titulo: z.string().trim().min(3, 'Título muito curto'),
  mensagem: z.string().trim().min(3, 'Escreva a mensagem'),
  autor: z.string(),
  criadoEm: z.iso.datetime(),
  fixado: z.boolean(),
});
export type Aviso = z.infer<typeof avisoSchema>;

export const novoAvisoSchema = avisoSchema.pick({ titulo: true, mensagem: true, fixado: true });
export type NovoAviso = z.infer<typeof novoAvisoSchema>;
