import type { Aula } from '@titans/shared';

/** Próxima aula a partir de agora (hoje mais tarde ou nos próximos dias). */
export function proximaAula(aulas: Aula[], agora = new Date()): { aula: Aula; emDias: number } | null {
  const hora = `${String(agora.getHours()).padStart(2, '0')}:${String(agora.getMinutes()).padStart(2, '0')}`;
  for (let emDias = 0; emDias < 7; emDias++) {
    const dia = (agora.getDay() + emDias) % 7;
    const candidatas = aulas
      .filter((a) => a.diaSemana === dia && (emDias > 0 || a.inicio > hora))
      .sort((a, b) => a.inicio.localeCompare(b.inicio));
    if (candidatas[0]) return { aula: candidatas[0], emDias };
  }
  return null;
}
