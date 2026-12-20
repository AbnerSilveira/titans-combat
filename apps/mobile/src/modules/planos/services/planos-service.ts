import type { Plano } from '@titans/shared';

import { db } from '@/mocks/db';
import { simularRede } from '@/mocks/simular-rede';

export const planosService = {
  async listar(): Promise<Plano[]> {
    await simularRede();
    return [...db.planos];
  },
};
