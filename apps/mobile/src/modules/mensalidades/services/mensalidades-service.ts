import { statusDaMensalidade, type Mensalidade, type StatusMensalidade } from '@titans/shared';

import { hojeIso } from '@/lib/datas';
import { db } from '@/mocks/db';
import { simularRede } from '@/mocks/simular-rede';

export type MensalidadeComAluno = Mensalidade & { alunoNome: string; status: StatusMensalidade };

const ORDEM_STATUS: Record<StatusMensalidade, number> = { atrasada: 0, 'em-aberto': 1, paga: 2 };

function enriquecer(m: Mensalidade, hoje: string): MensalidadeComAluno {
  const aluno = db.alunos.find((a) => a.id === m.alunoId);
  return { ...m, alunoNome: aluno?.nome ?? 'Aluno removido', status: statusDaMensalidade(m, hoje) };
}

/** Atrasadas primeiro, depois em aberto, depois pagas; dentro do grupo, por vencimento. */
function ordenar(a: MensalidadeComAluno, b: MensalidadeComAluno) {
  return ORDEM_STATUS[a.status] - ORDEM_STATUS[b.status] || a.vencimento.localeCompare(b.vencimento);
}

function encontrar(id: string): Mensalidade {
  const m = db.mensalidades.find((x) => x.id === id);
  if (!m) throw new Error('Mensalidade não encontrada.');
  return m;
}

export const mensalidadesService = {
  async listarPorCompetencia(competencia: string): Promise<MensalidadeComAluno[]> {
    await simularRede();
    const hoje = hojeIso();
    return db.mensalidades
      .filter((m) => m.competencia === competencia)
      .map((m) => enriquecer(m, hoje))
      .sort(ordenar);
  },

  async listarDoAluno(alunoId: string): Promise<MensalidadeComAluno[]> {
    await simularRede();
    const hoje = hojeIso();
    return db.mensalidades
      .filter((m) => m.alunoId === alunoId)
      .map((m) => enriquecer(m, hoje))
      .sort((a, b) => b.competencia.localeCompare(a.competencia));
  },

  async marcarComoPaga(id: string): Promise<void> {
    await simularRede();
    encontrar(id).pagoEm = hojeIso();
  },

  /** Pra corrigir um toque errado. */
  async desfazerPagamento(id: string): Promise<void> {
    await simularRede();
    encontrar(id).pagoEm = null;
  },
};
