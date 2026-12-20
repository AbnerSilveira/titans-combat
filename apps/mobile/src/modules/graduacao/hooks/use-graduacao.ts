import { useQuery } from '@tanstack/react-query';

import { graduacaoService } from '../services/graduacao-service';

export function useGraduacaoAluno(alunoId: string) {
  return useQuery({ queryKey: ['graduacao', 'aluno', alunoId], queryFn: () => graduacaoService.doAluno(alunoId) });
}

export function useAptosAoExame() {
  return useQuery({ queryKey: ['graduacao', 'aptos'], queryFn: graduacaoService.aptos });
}
