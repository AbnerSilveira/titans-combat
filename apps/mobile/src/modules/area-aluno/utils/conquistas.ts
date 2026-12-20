import type { Checkin } from '@titans/shared';

import { diaSemanaDe } from '@/lib/datas';

export type Conquista = { id: string; icone: string; titulo: string; descricao: string; conquistada: boolean };

type Dados = { checkins: Checkin[]; sequenciaSemanas: number; graduacoes: number };

/** Regras de EXEMPLO. As de verdade a gente define com o Kru. */
export function calcularConquistas({ checkins, sequenciaSemanas, graduacoes }: Dados): Conquista[] {
  const total = checkins.length;
  return [
    { id: 'primeiro', icone: '🥊', titulo: 'Primeiro treino', descricao: 'Fez o primeiro check-in', conquistada: total >= 1 },
    { id: 'dez', icone: '🔟', titulo: '10 treinos', descricao: 'Dez check-ins no CT', conquistada: total >= 10 },
    { id: 'vinte-cinco', icone: '💪', titulo: '25 treinos', descricao: 'Vinte e cinco check-ins', conquistada: total >= 25 },
    { id: 'cinquenta', icone: '🏆', titulo: '50 treinos', descricao: 'Cinquenta check-ins', conquistada: total >= 50 },
    {
      id: 'sequencia',
      icone: '🔥',
      titulo: 'Ritmo de luta',
      descricao: '4 semanas seguidas treinando',
      conquistada: sequenciaSemanas >= 4,
    },
    {
      id: 'madrugador',
      icone: '🌅',
      titulo: 'Madrugador',
      descricao: 'Treinou na aula das 6h',
      conquistada: checkins.some((c) => c.aulaId?.endsWith('-0600')),
    },
    {
      id: 'sabado',
      icone: '📅',
      titulo: 'Sábado no tatame',
      descricao: 'Treinou num sábado',
      conquistada: checkins.some((c) => diaSemanaDe(c.data) === 6),
    },
    { id: 'graduado', icone: '🎖️', titulo: 'Graduado', descricao: 'Trocou de prajied', conquistada: graduacoes >= 2 },
  ];
}
