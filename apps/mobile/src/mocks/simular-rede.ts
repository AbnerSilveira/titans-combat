/** Atraso artificial pra o protótipo se comportar como se falasse com uma API de verdade. */
export function simularRede(ms = 250): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
