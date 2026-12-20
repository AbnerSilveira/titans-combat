/**
 * Banco de mentira do PROTÓTIPO. Vive só na memória: fechou o app, voltou ao estado inicial.
 * Quando a API existir, os services passam a chamar a API e este arquivo sai.
 */
import type { Aluno, Aula, Mensalidade, Plano, SituacaoAluno } from '@titans/shared';

import { competenciaAtual, hojeIso, somarMeses } from '@/lib/datas';

export const ACADEMIA_ID = 'titans-combat';

let sequencia = 1000;
export function gerarId(prefixo: string): string {
  sequencia += 1;
  return `${prefixo}-${sequencia}`;
}

const planos: Plano[] = [
  { id: 'plano-2x', academiaId: ACADEMIA_ID, nome: '2x por semana', valorCentavos: 12000, aulasPorSemana: 2 },
  { id: 'plano-3x', academiaId: ACADEMIA_ID, nome: '3x por semana', valorCentavos: 15000, aulasPorSemana: 3 },
  { id: 'plano-livre', academiaId: ACADEMIA_ID, nome: 'Livre', valorCentavos: 18000, aulasPorSemana: null },
];

type Semente = [nome: string, telefone: string, planoId: string, diaVencimento: number, situacao: SituacaoAluno];

const sementes: Semente[] = [
  ['Ana Beatriz Rocha', '11987650001', 'plano-3x', 5, 'ativo'],
  ['Bruno Henrique Lima', '11987650002', 'plano-livre', 10, 'ativo'],
  ['Carla Mendes', '11987650003', 'plano-2x', 10, 'ativo'],
  ['Diego Fernandes', '11987650004', 'plano-3x', 15, 'ativo'],
  ['Eduarda Costa', '11987650005', 'plano-livre', 5, 'ativo'],
  ['Felipe Araújo', '11987650006', 'plano-2x', 20, 'ativo'],
  ['Gabriela Nunes', '11987650007', 'plano-3x', 25, 'ativo'],
  ['Henrique Prado', '11987650008', 'plano-livre', 15, 'ativo'],
  ['Isabela Teixeira', '11987650009', 'plano-2x', 28, 'ativo'],
  ['João Victor Alves', '11987650010', 'plano-3x', 10, 'ativo'],
  ['Larissa Monteiro', '11987650011', 'plano-2x', 5, 'inativo'],
  ['Matheus Ribeiro', '11987650012', 'plano-3x', 20, 'pendente'],
  ['Natália Souza', '11987650013', 'plano-2x', 10, 'pendente'],
];

const alunos: Aluno[] = sementes.map(([nome, telefone, planoId, diaVencimento, situacao], i) => ({
  id: `aluno-${i + 1}`,
  academiaId: ACADEMIA_ID,
  nome,
  telefone,
  planoId,
  diaVencimento,
  situacao,
  criadoEm: '2026-01-10T12:00:00.000Z',
}));

export function criarMensalidade(aluno: Aluno, competencia: string, pagoEm: string | null): Mensalidade {
  const plano = planos.find((p) => p.id === aluno.planoId);
  return {
    id: gerarId('mensalidade'),
    academiaId: ACADEMIA_ID,
    alunoId: aluno.id,
    competencia,
    valorCentavos: plano?.valorCentavos ?? 0,
    vencimento: `${competencia}-${String(aluno.diaVencimento).padStart(2, '0')}`,
    pagoEm,
  };
}

function gerarMensalidadesIniciais(): Mensalidade[] {
  const atual = competenciaAtual();
  const anterior = somarMeses(atual, -1);
  const hoje = hojeIso();
  // Alguns alunos ficam devendo, pra o protótipo mostrar todos os status.
  const devendoMesPassado = new Set(['aluno-3']);
  const naoPagaramEsteMes = new Set(['aluno-1', 'aluno-3', 'aluno-6', 'aluno-7', 'aluno-9']);

  return alunos
    .filter((a) => a.situacao === 'ativo')
    .flatMap((a) => {
      const passada = criarMensalidade(a, anterior, devendoMesPassado.has(a.id) ? null : `${anterior}-05`);
      const venceu = `${atual}-${String(a.diaVencimento).padStart(2, '0')}` <= hoje;
      const pagou = !naoPagaramEsteMes.has(a.id) && venceu;
      const atualM = criarMensalidade(a, atual, pagou ? `${atual}-${String(a.diaVencimento).padStart(2, '0')}` : null);
      return [passada, atualM];
    });
}

const aulas: Aula[] = [
  ...[1, 3, 5].flatMap((dia) => [
    { id: `aula-${dia}-07`, academiaId: ACADEMIA_ID, diaSemana: dia, inicio: '07:00', fim: '08:00', modalidade: 'Muay Thai', professor: 'Kru' },
    { id: `aula-${dia}-19`, academiaId: ACADEMIA_ID, diaSemana: dia, inicio: '19:00', fim: '20:30', modalidade: 'Muay Thai', professor: 'Kru', publico: 'Adulto' },
  ]),
  ...[2, 4].flatMap((dia) => [
    { id: `aula-${dia}-18`, academiaId: ACADEMIA_ID, diaSemana: dia, inicio: '18:00', fim: '19:00', modalidade: 'Muay Thai', professor: 'João', publico: 'Kids' },
    { id: `aula-${dia}-20`, academiaId: ACADEMIA_ID, diaSemana: dia, inicio: '20:00', fim: '21:30', modalidade: 'Muay Thai', professor: 'João', publico: 'Adulto' },
  ]),
  { id: 'aula-6-10', academiaId: ACADEMIA_ID, diaSemana: 6, inicio: '10:00', fim: '12:00', modalidade: 'Treino livre', professor: 'Kru' },
];

export const db = {
  planos,
  alunos,
  mensalidades: gerarMensalidadesIniciais(),
  aulas,
};
