import type { SituacaoAluno } from '@titans/shared';

import type { TomBadge } from '@/components/badge';

export const SITUACAO: Record<SituacaoAluno, { texto: string; tom: TomBadge }> = {
  ativo: { texto: 'Ativo', tom: 'success' },
  pendente: { texto: 'Aguardando aprovação', tom: 'warning' },
  inativo: { texto: 'Inativo', tom: 'neutral' },
};
