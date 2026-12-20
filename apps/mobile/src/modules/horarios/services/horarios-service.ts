import type { Aula } from '@titans/shared';

import { db } from '@/mocks/db';
import { simularRede } from '@/mocks/simular-rede';

export const horariosService = {
  async listar(): Promise<Aula[]> {
    await simularRede();
    return [...db.aulas].sort((a, b) => a.diaSemana - b.diaSemana || a.inicio.localeCompare(b.inicio));
  },
};
