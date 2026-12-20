/**
 * Login de DEMONSTRAÇÃO. Não confere senha, não guarda nada, não fala com servidor.
 * O login de verdade (argon2, tokens, recuperação, bloqueio por tentativas) nasce junto com a API.
 */
import { ALUNA_PREVIA_ID, db } from '@/mocks/db';
import { simularRede } from '@/mocks/simular-rede';

export type Sessao = { papel: 'kru' } | { papel: 'aluno'; alunoId: string };

export class ErroLogin extends Error {}

export const authService = {
  async entrar(email: string): Promise<Sessao> {
    await simularRede(400);
    const e = email.trim().toLowerCase();
    if (e.startsWith('kru')) return { papel: 'kru' };

    const aluno = db.alunos.find((a) => a.email?.toLowerCase() === e);
    if (aluno?.situacao === 'pendente') {
      throw new ErroLogin('Seu cadastro ainda está esperando a aprovação do CT.');
    }
    if (!aluno || aluno.situacao !== 'ativo') {
      // Mensagem genérica de propósito: não contar pra ninguém quais e-mails existem.
      throw new ErroLogin('E-mail ou senha inválidos.');
    }
    return { papel: 'aluno', alunoId: aluno.id };
  },

  atalhoKru(): Sessao {
    return { papel: 'kru' };
  },

  atalhoAluno(): Sessao {
    return { papel: 'aluno', alunoId: ALUNA_PREVIA_ID };
  },
};
