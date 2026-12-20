import { z } from 'zod';

/** Situação do cadastro: o aluno se cadastra e o CT aprova antes de liberar. */
export const situacaoAlunoSchema = z.enum(['pendente', 'ativo', 'inativo']);
export type SituacaoAluno = z.infer<typeof situacaoAlunoSchema>;

export const alunoSchema = z.object({
  id: z.string(),
  academiaId: z.string(),
  nome: z.string().trim().min(3, 'Informe o nome completo'),
  telefone: z
    .string()
    .trim()
    .regex(/^\d{10,11}$/, 'Telefone com DDD, só números (ex.: 11987654321)'),
  email: z.email('E-mail inválido').optional(),
  dataNascimento: z.iso.date().optional(),
  planoId: z.string(),
  diaVencimento: z.number().int().min(1).max(28),
  situacao: situacaoAlunoSchema,
  criadoEm: z.iso.datetime(),
});
export type Aluno = z.infer<typeof alunoSchema>;

/** O que o formulário de cadastro envia. O resto o sistema preenche. */
export const novoAlunoSchema = alunoSchema.pick({
  nome: true,
  telefone: true,
  email: true,
  planoId: true,
  diaVencimento: true,
});
export type NovoAluno = z.infer<typeof novoAlunoSchema>;
