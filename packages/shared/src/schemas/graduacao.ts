import { z } from 'zod';

/**
 * Graduações (prajied) de EXEMPLO. Cada federação/CT usa uma sequência de cores;
 * a real vem do Kru e vai virar cadastro por academia.
 */
export const graduacaoSchema = z.object({
  id: z.string(),
  academiaId: z.string(),
  nome: z.string().min(1),
  /** Cor do prajied em hexadecimal, pra desenhar a faixinha. */
  cor: z.string().regex(/^#[0-9a-fA-F]{6}$/),
  ordem: z.number().int().nonnegative(),
  /** Treinos mínimos desde a última graduação pra ficar apto ao exame. */
  treinosMinimos: z.number().int().nonnegative(),
});
export type Graduacao = z.infer<typeof graduacaoSchema>;

export const graduacaoAlunoSchema = z.object({
  id: z.string(),
  alunoId: z.string(),
  graduacaoId: z.string(),
  data: z.iso.date(),
});
export type GraduacaoAluno = z.infer<typeof graduacaoAlunoSchema>;
