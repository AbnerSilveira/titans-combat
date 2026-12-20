import { novoAvisoSchema, type Aviso, type NovoAviso } from '@titans/shared';

import { ACADEMIA_ID, db, gerarId } from '@/mocks/db';
import { simularRede } from '@/mocks/simular-rede';

export const avisosService = {
  /** Fixados primeiro, depois do mais novo pro mais antigo. */
  async listar(): Promise<Aviso[]> {
    await simularRede();
    return [...db.avisos].sort((a, b) => Number(b.fixado) - Number(a.fixado) || b.criadoEm.localeCompare(a.criadoEm));
  },

  async criar(dados: NovoAviso): Promise<Aviso> {
    await simularRede();
    const validos = novoAvisoSchema.parse(dados);
    const aviso: Aviso = {
      ...validos,
      id: gerarId('aviso'),
      academiaId: ACADEMIA_ID,
      autor: 'Kru Washington',
      criadoEm: new Date().toISOString(),
    };
    db.avisos.push(aviso);
    return aviso;
  },
};
