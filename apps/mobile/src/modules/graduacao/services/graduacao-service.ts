import type { Aluno, Graduacao, GraduacaoAluno } from '@titans/shared';

import { db } from '@/mocks/db';
import { simularRede } from '@/mocks/simular-rede';

export type SituacaoGraduacao = {
  atual: Graduacao | null;
  desde: string | null;
  proxima: Graduacao | null;
  /** Treinos desde a última graduação. */
  treinos: number;
  apto: boolean;
  historico: (GraduacaoAluno & { graduacao: Graduacao })[];
};

function situacaoDo(alunoId: string): SituacaoGraduacao {
  const historico = db.graduacoesAlunos
    .filter((g) => g.alunoId === alunoId)
    .map((g) => ({ ...g, graduacao: db.graduacoes.find((x) => x.id === g.graduacaoId)! }))
    .sort((a, b) => b.data.localeCompare(a.data));
  const ultima = historico[0];
  const atual = ultima?.graduacao ?? null;
  const proxima = db.graduacoes.find((g) => g.ordem === (atual ? atual.ordem + 1 : 0)) ?? null;
  const treinos = db.checkins.filter((c) => c.alunoId === alunoId && (!ultima || c.data > ultima.data)).length;
  return {
    atual,
    desde: ultima?.data ?? null,
    proxima,
    treinos,
    apto: !!atual && !!proxima && treinos >= proxima.treinosMinimos,
    historico,
  };
}

export const graduacaoService = {
  async doAluno(alunoId: string): Promise<SituacaoGraduacao> {
    await simularRede();
    return situacaoDo(alunoId);
  },

  /** Quem já tem treinos suficientes pro próximo exame. */
  async aptos(): Promise<{ aluno: Aluno; situacao: SituacaoGraduacao }[]> {
    await simularRede();
    return db.alunos
      .filter((a) => a.situacao === 'ativo')
      .map((aluno) => ({ aluno, situacao: situacaoDo(aluno.id) }))
      .filter((x) => x.situacao.apto);
  },
};
