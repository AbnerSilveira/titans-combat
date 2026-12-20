import { useQuery } from '@tanstack/react-query';

import { planosService } from '../services/planos-service';

export function usePlanos() {
  return useQuery({ queryKey: ['planos'], queryFn: planosService.listar });
}
