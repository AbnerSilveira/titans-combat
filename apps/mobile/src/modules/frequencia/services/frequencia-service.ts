import type { Aluno, Checkin } from '@titans/shared';

import { diasEntre, hojeIso, inicioDaSemana, somarDias } from '@/lib/datas';
import { ACADEMIA_ID, db, gerarId } from '@/mocks/db';
import { simularRede } from '@/mocks/simular-rede';

export type DiaFrequencia = { data: string; total: number };
export type AlunoSumido = { aluno: Aluno; diasSemTreinar: number | null };

export type ResumoFrequencia = {
  ultimosDias: DiaFrequencia[];
  checkinsSemana: number;
  mediaPorDia: number;
  sumidos: AlunoSumido[];
};

export type FrequenciaAluno = {
  totalMes: number;
  total: number;
  ultimo: string | null;
  /** Semanas seguidas (até a atual ou a anterior) com pelo menos 1 treino. */
  sequenciaSemanas: number;
  treinouHoje: boolean;
  checkins: Checkin[];
};

const DIAS_PRA_SUMIR = 10;
const SEMANAS_LOTACAO = 8;

export type Lotacao = {
  dias: number[];
  horarios: string[];
  /** Média de alunos por aula, chave `${dia}-${inicio}`. Sem aula = ausente. */
  media: Record<string, number>;
  maximo: number;
};

function ultimoCheckin(alunoId: string): string | null {
  return db.checkins.filter((c) => c.alunoId === alunoId).reduce<string | null>((maior, c) => (!maior || c.data > maior ? c.data : maior), null);
}

function sequenciaDeSemanas(datas: string[], hoje: string): number {
  const semanas = new Set(datas.map(inicioDaSemana));
  let semana = inicioDaSemana(hoje);
  // A semana atual ainda está em andamento: se não treinou nela, conta a partir da anterior.
  if (!semanas.has(semana)) semana = somarDias(semana, -7);
  let total = 0;
  while (semanas.has(semana)) {
    total += 1;
    semana = somarDias(semana, -7);
  }
  return total;
}

export const frequenciaService = {
  async resumoKru(): Promise<ResumoFrequencia> {
    await simularRede();
    const hoje = hojeIso();
    const ultimosDias = Array.from({ length: 14 }, (_, i) => {
      const data = somarDias(hoje, i - 13);
      return { data, total: db.checkins.filter((c) => c.data === data).length };
    });
    const segunda = inicioDaSemana(hoje);
    const checkinsSemana = db.checkins.filter((c) => c.data >= segunda).length;
    const diasComAula = ultimosDias.filter((d) => d.total > 0);
    const mediaPorDia = diasComAula.length
      ? Math.round(diasComAula.reduce((t, d) => t + d.total, 0) / diasComAula.length)
      : 0;

    const sumidos = db.alunos
      .filter((a) => a.situacao === 'ativo')
      .map((aluno) => {
        const ultimo = ultimoCheckin(aluno.id);
        return { aluno, diasSemTreinar: ultimo ? diasEntre(ultimo, hoje) : null };
      })
      .filter((s) => s.diasSemTreinar === null || s.diasSemTreinar >= DIAS_PRA_SUMIR)
      .sort((a, b) => (b.diasSemTreinar ?? 999) - (a.diasSemTreinar ?? 999));

    return { ultimosDias, checkinsSemana, mediaPorDia, sumidos };
  },

  /** Média de check-ins por aula nas últimas 8 semanas. */
  async lotacao(): Promise<Lotacao> {
    await simularRede();
    const desde = somarDias(hojeIso(), -SEMANAS_LOTACAO * 7);
    const media: Record<string, number> = {};
    for (const aula of db.aulas) {
      const total = db.checkins.filter((c) => c.aulaId === aula.id && c.data >= desde).length;
      media[`${aula.diaSemana}-${aula.inicio}`] = Math.round((total / SEMANAS_LOTACAO) * 10) / 10;
    }
    const dias = [...new Set(db.aulas.map((a) => a.diaSemana))].sort((a, b) => ((a + 6) % 7) - ((b + 6) % 7));
    const horarios = [...new Set(db.aulas.map((a) => a.inicio))].sort();
    return { dias, horarios, media, maximo: Math.max(1, ...Object.values(media)) };
  },

  async doAluno(alunoId: string): Promise<FrequenciaAluno> {
    await simularRede();
    const hoje = hojeIso();
    const checkins = db.checkins.filter((c) => c.alunoId === alunoId).sort((a, b) => b.data.localeCompare(a.data));
    const datas = checkins.map((c) => c.data);
    return {
      totalMes: datas.filter((d) => d.startsWith(hoje.slice(0, 7))).length,
      total: datas.length,
      ultimo: datas[0] ?? null,
      sequenciaSemanas: sequenciaDeSemanas(datas, hoje),
      treinouHoje: datas.includes(hoje),
      checkins,
    };
  },

  /** Prévia: no app real o aluno lê o QR da parede; aqui é um botão. */
  async fazerCheckin(alunoId: string): Promise<void> {
    await simularRede(400);
    const hoje = hojeIso();
    if (db.checkins.some((c) => c.alunoId === alunoId && c.data === hoje)) return;
    db.checkins.push({ id: gerarId('checkin'), academiaId: ACADEMIA_ID, alunoId, data: hoje, aulaId: null });
  },
};
