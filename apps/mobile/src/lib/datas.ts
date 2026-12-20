const pad = (n: number) => String(n).padStart(2, '0');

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

/** Dia da semana de hoje (0 = domingo). */
export function diaSemanaHoje(): number {
  return new Date().getDay();
}
