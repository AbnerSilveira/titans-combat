import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { frequenciaService } from '../services/frequencia-service';

export function useResumoFrequencia() {
  return useQuery({ queryKey: ['frequencia', 'resumo'], queryFn: frequenciaService.resumoKru });
}

export function useLotacao() {
  return useQuery({ queryKey: ['frequencia', 'lotacao'], queryFn: frequenciaService.lotacao });
}

export function useFrequenciaAluno(alunoId: string) {
  return useQuery({ queryKey: ['frequencia', 'aluno', alunoId], queryFn: () => frequenciaService.doAluno(alunoId) });
}

export function useFazerCheckin() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (alunoId: string) => frequenciaService.fazerCheckin(alunoId),
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: ['frequencia'] }),
        queryClient.invalidateQueries({ queryKey: ['graduacao'] }),
      ]),
  });
}
