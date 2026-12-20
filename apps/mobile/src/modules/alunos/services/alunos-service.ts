import { novoAlunoSchema, type Aluno, type NovoAluno } from '@titans/shared';

import { competenciaAtual, hojeIso } from '@/lib/datas';
import { ACADEMIA_ID, criarMensalidade, db, gerarId } from '@/mocks/db';
import { simularRede } from '@/mocks/simular-rede';

/** Todo aluno que entra começa no primeiro prajied (exemplo). */
function darGraduacaoInicialSeFaltar(aluno: Aluno) {
  if (db.graduacoesAlunos.some((g) => g.alunoId === aluno.id)) return;
  db.graduacoesAlunos.push({ id: gerarId('gradaluno'), alunoId: aluno.id, graduacaoId: 'grad-0', data: hojeIso() });
}

function gerarMensalidadeDoMesSeFaltar(aluno: Aluno) {
  const competencia = competenciaAtual();
  const jaTem = db.mensalidades.some((m) => m.alunoId === aluno.id && m.competencia === competencia);
  if (!jaTem) db.mensalidades.push(criarMensalidade(aluno, competencia, null));
}

export const alunosService = {
  async listar(): Promise<Aluno[]> {
    await simularRede();
    return [...db.alunos].sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
  },

  async buscarPorId(id: string): Promise<Aluno> {
    await simularRede();
    const aluno = db.alunos.find((a) => a.id === id);
    if (!aluno) throw new Error('Aluno não encontrado.');
    return aluno;
  },

  /** Cadastro feito pelo CT: já entra ativo e com a mensalidade do mês gerada. */
  async criar(dados: NovoAluno): Promise<Aluno> {
    await simularRede();
    const validos = novoAlunoSchema.parse(dados);
    const aluno: Aluno = {
      ...validos,
      id: gerarId('aluno'),
      academiaId: ACADEMIA_ID,
      situacao: 'ativo',
      criadoEm: new Date().toISOString(),
    };
    db.alunos.push(aluno);
    gerarMensalidadeDoMesSeFaltar(aluno);
    darGraduacaoInicialSeFaltar(aluno);
    return aluno;
  },

  /** Cadastro feito pelo próprio aluno ("Quero ser aluno"): entra pendente, o CT aprova. */
  async solicitarCadastro(dados: NovoAluno): Promise<Aluno> {
    await simularRede();
    const validos = novoAlunoSchema.parse(dados);
    const aluno: Aluno = {
      ...validos,
      id: gerarId('aluno'),
      academiaId: ACADEMIA_ID,
      situacao: 'pendente',
      criadoEm: new Date().toISOString(),
    };
    db.alunos.push(aluno);
    return aluno;
  },

  /** Aluno que se cadastrou sozinho e o CT liberou. */
  async aprovar(id: string): Promise<Aluno> {
    await simularRede();
    const aluno = db.alunos.find((a) => a.id === id);
    if (!aluno) throw new Error('Aluno não encontrado.');
    aluno.situacao = 'ativo';
    gerarMensalidadeDoMesSeFaltar(aluno);
    darGraduacaoInicialSeFaltar(aluno);
    return aluno;
  },
};
