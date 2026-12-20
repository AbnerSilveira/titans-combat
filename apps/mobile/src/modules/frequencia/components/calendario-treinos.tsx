import type { Checkin } from '@titans/shared';
import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { hojeIso, inicioDaSemana, somarDias } from '@/lib/datas';

const SEMANAS = 16;
const DIAS = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D'];

/** Estilo "contribuições do GitHub": cada quadradinho é um dia, vermelho = treinou. */
export function CalendarioTreinos({ checkins }: { checkins: Checkin[] }) {
  const theme = useTheme();
  const hoje = hojeIso();
  const treinou = new Set(checkins.map((c) => c.data));
  const primeiraSegunda = somarDias(inicioDaSemana(hoje), -(SEMANAS - 1) * 7);
  const semanas = Array.from({ length: SEMANAS }, (_, s) =>
    Array.from({ length: 7 }, (_, d) => somarDias(primeiraSegunda, s * 7 + d)),
  );
  const noPeriodo = [...treinou].filter((d) => d >= primeiraSegunda).length;

  return (
    <View style={styles.bloco}>
      <View style={styles.grade}>
        <View style={styles.coluna}>
          {DIAS.map((d, i) => (
            <ThemedText key={i} type="eyebrow" style={styles.letra}>
              {i % 2 === 0 ? d : ''}
            </ThemedText>
          ))}
        </View>
        {semanas.map((dias) => (
          <View key={dias[0]} style={[styles.coluna, styles.semana]}>
            {dias.map((data) => {
              const futuro = data > hoje;
              return (
                <View
                  key={data}
                  style={[
                    styles.dia,
                    {
                      backgroundColor: futuro ? 'transparent' : treinou.has(data) ? theme.primary : theme.backgroundSelected,
                    },
                    data === hoje && { borderWidth: 1.5, borderColor: theme.text },
                  ]}
                />
              );
            })}
          </View>
        ))}
      </View>
      <ThemedText type="small" themeColor="textSecondary">
        {noPeriodo} treinos nas últimas {SEMANAS} semanas.
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  bloco: {
    gap: Spacing.two,
  },
  grade: {
    flexDirection: 'row',
    gap: 3,
  },
  coluna: {
    gap: 3,
  },
  semana: {
    flex: 1,
  },
  letra: {
    height: 14,
    lineHeight: 14,
    fontSize: 9,
    width: 12,
  },
  dia: {
    height: 14,
    borderRadius: 3,
  },
});
