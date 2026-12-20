const pad = (n: number) => String(n).padStart(2, '0');
const DIA_MS = 86_400_000;

/** Data de hoje no fuso do aparelho, em AAAA-MM-DD. */
export function hojeIso(): string {
  const d = new Date();
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/** Mês atual em AAAA-MM. */
export function competenciaAtual(): string {
  return hojeIso().slice(0, 7);
}

/** Soma (ou subtrai) meses de uma competência AAAA-MM. */
export function somarMeses(competencia: string, meses: number): string {
  const [ano, mes] = competencia.split('-').map(Number);
  const total = ano * 12 + (mes - 1) + meses;
  return `${Math.floor(total / 12)}-${pad((total % 12) + 1)}`;
}

/** AAAA-MM-DD -> milissegundos em UTC (conta de dias sem sofrer com horário de verão/fuso). */
function utc(dataIso: string): number {
  const [a, m, d] = dataIso.split('-').map(Number);
  return Date.UTC(a, m - 1, d);
}

function deUtc(ms: number): string {
  const d = new Date(ms);
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
}

export function somarDias(dataIso: string, dias: number): string {
  return deUtc(utc(dataIso) + dias * DIA_MS);
}

/** Quantos dias de `de` até `ate` (positivo se `ate` for depois). */
export function diasEntre(de: string, ate: string): number {
  return Math.round((utc(ate) - utc(de)) / DIA_MS);
}

/** Dia da semana de uma data (0 = domingo). */
export function diaSemanaDe(dataIso: string): number {
  return new Date(utc(dataIso)).getUTCDay();
}

/** Dia da semana de hoje (0 = domingo). */
export function diaSemanaHoje(): number {
  return diaSemanaDe(hojeIso());
}

/** Segunda-feira da semana de uma data (as semanas começam na segunda). */
export function inicioDaSemana(dataIso: string): string {
  const dow = diaSemanaDe(dataIso);
  return somarDias(dataIso, -((dow + 6) % 7));
}
