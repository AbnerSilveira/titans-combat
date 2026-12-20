import { statusDaMensalidade, type Aula } from '@titans/shared';

import { competenciaAtual, diaSemanaHoje, hojeIso, somarMeses } from '@/lib/datas';
import { db } from '@/mocks/db';
import { simularRede } from '@/mocks/simular-rede';

export type ResumoPainel = {
  ativos: number;
  pendentes: number;
  /** Atrasadas de qualquer mês, não só do atual. */
  atrasadas: number;
  recebidoMesCentavos: number;
  aReceberMesCentavos: number;
  aulasHoje: Aula[];
};

export type MesReceita = { competencia: string; recebidoCentavos: number; pendenteCentavos: number };
export type MesAlunos = { competencia: string; ativos: number; entradas: number; saidas: number };
export type HistoricoPainel = { receita: MesReceita[]; alunos: MesAlunos[] };

/** Alunos "ativos" no mês = quem tem mensalidade naquele mês (pagante). */
function alunosDoMes(competencia: string): Set<string> {
  return new Set(db.mensalidades.filter((m) => m.competencia === competencia).map((m) => m.alunoId));
}

export const painelService = {
  /** Últimos 6 meses (o atual incluído). */
  async historico(): Promise<HistoricoPainel> {
    await simularRede();
    const atual = competenciaAtual();
    const meses = Array.from({ length: 6 }, (_, i) => somarMeses(atual, i - 5));

    const receita = meses.map((competencia) => {
      const doMes = db.mensalidades.filter((m) => m.competencia === competencia);
      return {
        competencia,
        recebidoCentavos: doMes.filter((m) => m.pagoEm).reduce((t, m) => t + m.valorCentavos, 0),
        pendenteCentavos: doMes.filter((m) => !m.pagoEm).reduce((t, m) => t + m.valorCentavos, 0),
      };
    });

    const alunos = meses.map((competencia) => {
      const agora = alunosDoMes(competencia);
      const antes = alunosDoMes(somarMeses(competencia, -1));
      return {
        competencia,
        ativos: agora.size,
        entradas: [...agora].filter((id) => !antes.has(id)).length,
        saidas: [...antes].filter((id) => !agora.has(id)).length,
      };
    });

    return { receita, alunos };
  },

  async resumo(): Promise<ResumoPainel> {
    await simularRede();
    const hoje = hojeIso();
    const competencia = competenciaAtual();
    const doMes = db.mensalidades.filter((m) => m.competencia === competencia);
    const dia = diaSemanaHoje();

    return {
      ativos: db.alunos.filter((a) => a.situacao === 'ativo').length,
      pendentes: db.alunos.filter((a) => a.situacao === 'pendente').length,
      atrasadas: db.mensalidades.filter((m) => statusDaMensalidade(m, hoje) === 'atrasada').length,
      recebidoMesCentavos: doMes.filter((m) => m.pagoEm).reduce((t, m) => t + m.valorCentavos, 0),
      aReceberMesCentavos: doMes.filter((m) => !m.pagoEm).reduce((t, m) => t + m.valorCentavos, 0),
      aulasHoje: db.aulas.filter((a) => a.diaSemana === dia).sort((a, b) => a.inicio.localeCompare(b.inicio)),
    };
  },
};
