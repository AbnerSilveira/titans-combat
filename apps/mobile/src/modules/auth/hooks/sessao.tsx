import { useQueryClient } from '@tanstack/react-query';
import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

import type { Sessao } from '../services/auth-service';

type ContextoSessao = {
  sessao: Sessao | null;
  iniciar: (sessao: Sessao) => void;
  sair: () => void;
};

const Contexto = createContext<ContextoSessao | null>(null);

/** Guarda quem está logado só na memória (fechou o app, deslogou). */
export function SessaoProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const [sessao, setSessao] = useState<Sessao | null>(null);

  const valor = useMemo<ContextoSessao>(
    () => ({
      sessao,
      iniciar: setSessao,
      sair: () => {
        // Limpa o cache pra um usuário não ver dados do anterior.
        queryClient.clear();
        setSessao(null);
      },
    }),
    [sessao, queryClient],
  );

  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>;
}

export function useSessao() {
  const contexto = useContext(Contexto);
  if (!contexto) throw new Error('useSessao precisa estar dentro de <SessaoProvider>.');
  return contexto;
}

/** Id do aluno logado. Só use nas telas do aluno (o layout já garante que é aluno). */
export function useAlunoLogadoId(): string {
  const { sessao } = useSessao();
  return sessao?.papel === 'aluno' ? sessao.alunoId : '';
}
