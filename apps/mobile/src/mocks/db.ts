/**
 * Banco de mentira do PROTÓTIPO. Vive só na memória: fechou o app, voltou ao estado inicial.
 * Quando a API existir, os services passam a chamar a API e este arquivo sai.
 */
import type { Aluno, Aula, Aviso, Checkin, Graduacao, GraduacaoAluno, Mensalidade, Plano, SituacaoAluno } from '@titans/shared';

import { competenciaAtual, diaSemanaDe, hojeIso, somarDias, somarMeses } from '@/lib/datas';

export const ACADEMIA_ID = 'titans-combat';
/** Aluna usada na prévia da visão do aluno. */
export const ALUNA_PREVIA_ID = 'aluno-1';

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

// ---------------------------------------------------------------------------
// PRÉVIA DA FASE 2: graduação, check-ins e avisos
// ---------------------------------------------------------------------------

/** Gerador de números "aleatórios" sempre iguais (mulberry32), pra o protótipo não mudar a cada abertura. */
function aleatorio(semente: number) {
  let s = semente;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Sequência de EXEMPLO. A real (cores, nomes, regras) vem do Kru. */
const graduacoes: Graduacao[] = [
  { nome: 'Branco', cor: '#F5F5F5', treinosMinimos: 0 },
  { nome: 'Amarelo', cor: '#FACC15', treinosMinimos: 24 },
  { nome: 'Laranja', cor: '#F97316', treinosMinimos: 30 },
  { nome: 'Verde', cor: '#22C55E', treinosMinimos: 36 },
  { nome: 'Azul', cor: '#3B82F6', treinosMinimos: 40 },
  { nome: 'Marrom', cor: '#92400E', treinosMinimos: 48 },
  { nome: 'Preto', cor: '#18181B', treinosMinimos: 60 },
].map((g, ordem) => ({ ...g, id: `grad-${ordem}`, academiaId: ACADEMIA_ID, ordem }));

const ativos = alunos.filter((a) => a.situacao === 'ativo');

function gerarGraduacoes(): GraduacaoAluno[] {
  const sorteio = aleatorio(42);
  const hoje = hojeIso();
  return ativos.flatMap((aluno, i) => {
    // Ana (aluna da prévia do app) tem uma história fixa; os outros, sorteada.
    const nivel = aluno.id === 'aluno-1' ? 1 : Math.floor(sorteio() * 4);
    // Ana se graduou há 45 dias (fica a 1 treino do próximo exame); os outros, entre 2 e 5 meses atrás.
    const ultimaHaDias = aluno.id === 'aluno-1' ? 45 : 60 + Math.floor(sorteio() * 90);
    return Array.from({ length: nivel + 1 }, (_, n) => ({
      id: `gradaluno-${i}-${n}`,
      alunoId: aluno.id,
      graduacaoId: `grad-${n}`,
      // Cada graduação ~5 meses depois da anterior.
      data: somarDias(hoje, -((nivel - n) * 150 + ultimaHaDias)),
    }));
  });
}

/** Quem "sumiu" (sem treinar há 2+ semanas), pra prévia do painel de frequência. */
const SUMIDOS = new Set(['aluno-2', 'aluno-8']);

function gerarCheckins(): Checkin[] {
  const sorteio = aleatorio(7);
  const hoje = hojeIso();
  const lista: Checkin[] = [];
  const assiduidade = new Map(ativos.map((a) => [a.id, a.id === 'aluno-1' ? 0.75 : 0.3 + sorteio() * 0.4]));

  for (let diasAtras = 1; diasAtras <= 150; diasAtras++) {
    const data = somarDias(hoje, -diasAtras);
    const aulasDoDia = aulas.filter((a) => a.diaSemana === diaSemanaDe(data));
    if (aulasDoDia.length === 0) continue;
    for (const aluno of ativos) {
      if (SUMIDOS.has(aluno.id) && diasAtras < 16) continue;
      // Ana treina há 2 meses e nunca foi num sábado: deixa conquistas bloqueadas pra prévia mostrar.
      if (aluno.id === 'aluno-1' && (diasAtras > 60 || diaSemanaDe(data) === 6)) continue;
      if (sorteio() > (assiduidade.get(aluno.id) ?? 0)) continue;
      const aula = aulasDoDia[Math.floor(sorteio() * aulasDoDia.length)];
      lista.push({ id: gerarId('checkin'), academiaId: ACADEMIA_ID, alunoId: aluno.id, data, aulaId: aula.id });
    }
  }
  return lista;
}

const avisos: Aviso[] = [
  {
    id: 'aviso-1',
    academiaId: ACADEMIA_ID,
    titulo: 'Horário de fim de ano',
    mensagem: 'Entre o Natal e o Ano-Novo a grade muda. Confira aqui no app antes de sair de casa.',
    autor: 'Kru Washington',
    criadoEm: `${somarDias(hojeIso(), -1)}T12:00:00.000Z`,
    fixado: true,
  },
  {
    id: 'aviso-2',
    academiaId: ACADEMIA_ID,
    titulo: 'Exame de graduação',
    mensagem: 'Quem estiver apto vai receber a confirmação pelo app. Treino focado em técnica nas duas semanas antes.',
    autor: 'Kru Washington',
    criadoEm: `${somarDias(hojeIso(), -4)}T12:00:00.000Z`,
    fixado: false,
  },
  {
    id: 'aviso-3',
    academiaId: ACADEMIA_ID,
    titulo: 'Chegou material na loja',
    mensagem: 'Bandagens, protetor bucal e camisas da equipe. Fala com a recepção.',
    autor: 'Recepção',
    criadoEm: `${somarDias(hojeIso(), -9)}T12:00:00.000Z`,
    fixado: false,
  },
];

export const db = {
  planos,
  alunos,
  mensalidades: gerarMensalidadesIniciais(),
  aulas,
  graduacoes,
  graduacoesAlunos: gerarGraduacoes(),
  checkins: gerarCheckins(),
  avisos,
};
