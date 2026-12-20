import { useQuery } from '@tanstack/react-query';

import { horariosService } from '../services/horarios-service';

export function useHorarios() {
  return useQuery({ queryKey: ['horarios'], queryFn: horariosService.listar });
}
