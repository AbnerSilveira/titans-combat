import { statusDaMensalidade, type Aula } from '@titans/shared';

import { competenciaAtual, diaSemanaHoje, hojeIso } from '@/lib/datas';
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

export const painelService = {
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
