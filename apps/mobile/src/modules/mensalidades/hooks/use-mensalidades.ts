import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { mensalidadesService } from '../services/mensalidades-service';

export const mensalidadesKeys = {
  todas: ['mensalidades'] as const,
  competencia: (c: string) => ['mensalidades', 'competencia', c] as const,
  aluno: (id: string) => ['mensalidades', 'aluno', id] as const,
};

export function useMensalidadesDoMes(competencia: string) {
  return useQuery({
    queryKey: mensalidadesKeys.competencia(competencia),
    queryFn: () => mensalidadesService.listarPorCompetencia(competencia),
  });
}

export function useMensalidadesDoAluno(alunoId: string) {
  return useQuery({
    queryKey: mensalidadesKeys.aluno(alunoId),
    queryFn: () => mensalidadesService.listarDoAluno(alunoId),
  });
}

export function useAlternarPagamento() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, pagar }: { id: string; pagar: boolean }) =>
      pagar ? mensalidadesService.marcarComoPaga(id) : mensalidadesService.desfazerPagamento(id),
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: mensalidadesKeys.todas }),
        queryClient.invalidateQueries({ queryKey: ['painel'] }),
      ]),
  });
}
