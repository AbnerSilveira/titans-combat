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

/** Grade real do Muay Thai da unidade Laranjeiras (cartaz de 20/12/2026). Turmas ainda não informadas. */
const PROFESSOR = 'Kru Washington';

const grade: [dias: number[], inicio: string, fim: string][] = [
  [[1, 3, 5], '06:00', '07:00'],
  [[1, 3, 5], '07:00', '08:00'],
  [[1, 3, 5], '08:00', '09:00'],
  [[1, 3, 5], '19:00', '20:00'],
  [[1, 3], '16:30', '17:30'],
  [[1, 3], '20:00', '21:00'],
  [[1, 3], '21:00', '22:00'],
  [[2, 4], '10:00', '11:00'],
  [[2, 4], '18:00', '19:00'],
  [[2, 4], '21:00', '22:00'],
  [[2, 4, 5], '15:00', '16:00'],
  [[6], '07:00', '08:30'],
];

const aulas: Aula[] = grade.flatMap(([dias, inicio, fim]) =>
  dias.map((diaSemana) => ({
    id: `aula-${diaSemana}-${inicio.replace(':', '')}`,
    academiaId: ACADEMIA_ID,
    diaSemana,
    inicio,
    fim,
    modalidade: 'Muay Thai',
    professor: PROFESSOR,
  })),
);

export const db = {
  planos,
  alunos,
  mensalidades: gerarMensalidadesIniciais(),
  aulas,
};
