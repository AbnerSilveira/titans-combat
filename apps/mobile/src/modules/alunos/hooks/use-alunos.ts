import type { NovoAluno } from '@titans/shared';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { alunosService } from '../services/alunos-service';

export const alunosKeys = {
  todos: ['alunos'] as const,
  detalhe: (id: string) => ['alunos', id] as const,
};

export function useAlunos() {
  return useQuery({ queryKey: alunosKeys.todos, queryFn: alunosService.listar });
}

export function useAluno(id: string) {
  return useQuery({ queryKey: alunosKeys.detalhe(id), queryFn: () => alunosService.buscarPorId(id) });
}

/** Cadastrar ou aprovar mexe em alunos, mensalidades e no resumo do painel. */
function useInvalidarTudo() {
  const queryClient = useQueryClient();
  return () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: alunosKeys.todos }),
      queryClient.invalidateQueries({ queryKey: ['mensalidades'] }),
      queryClient.invalidateQueries({ queryKey: ['painel'] }),
    ]);
}

export function useCriarAluno() {
  const invalidar = useInvalidarTudo();
  return useMutation({
    mutationFn: (dados: NovoAluno) => alunosService.criar(dados),
    onSuccess: invalidar,
  });
}

export function useAprovarAluno() {
  const invalidar = useInvalidarTudo();
  return useMutation({
    mutationFn: (id: string) => alunosService.aprovar(id),
    onSuccess: invalidar,
  });
}

export function useSolicitarCadastro() {
  const invalidar = useInvalidarTudo();
  return useMutation({
    mutationFn: (dados: NovoAluno) => alunosService.solicitarCadastro(dados),
    onSuccess: invalidar,
  });
}
