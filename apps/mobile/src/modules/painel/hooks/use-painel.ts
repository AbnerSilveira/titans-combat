import { useQuery } from '@tanstack/react-query';

import { painelService } from '../services/painel-service';

export function usePainel() {
  return useQuery({ queryKey: ['painel'], queryFn: painelService.resumo });
}

export function useHistoricoPainel() {
  return useQuery({ queryKey: ['painel', 'historico'], queryFn: painelService.historico });
}
