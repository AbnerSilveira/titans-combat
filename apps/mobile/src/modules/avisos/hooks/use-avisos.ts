import type { NovoAviso } from '@titans/shared';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { avisosService } from '../services/avisos-service';

export function useAvisos() {
  return useQuery({ queryKey: ['avisos'], queryFn: avisosService.listar });
}

export function useCriarAviso() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (dados: NovoAviso) => avisosService.criar(dados),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['avisos'] }),
  });
}
