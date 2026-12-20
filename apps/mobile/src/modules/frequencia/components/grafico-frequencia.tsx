import { formatarDiaMes } from '@titans/shared';
import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { hojeIso } from '@/lib/datas';

import type { DiaFrequencia } from '../services/frequencia-service';

const ALTURA = 96;

/** Barras simples feitas com View: sem biblioteca de gráfico pra um protótipo. */
export function GraficoFrequencia({ dias }: { dias: DiaFrequencia[] }) {
  const theme = useTheme();
  const maximo = Math.max(1, ...dias.map((d) => d.total));
  const hoje = hojeIso();

  return (
    <View>
      <View style={[styles.barras, { height: ALTURA }]}>
        {dias.map((d) => (
          <View key={d.data} style={styles.coluna} accessibilityLabel={`${formatarDiaMes(d.data)}: ${d.total} treinos`}>
            <View
              style={{
                height: Math.max(2, (d.total / maximo) * ALTURA),
                borderRadius: 3,
                backgroundColor: d.data === hoje ? theme.primary : d.total ? theme.text : theme.border,
                opacity: d.data === hoje ? 1 : 0.85,
              }}
            />
          </View>
        ))}
      </View>
      <View style={styles.legenda}>
        <ThemedText type="eyebrow">{formatarDiaMes(dias[0]?.data ?? hoje)}</ThemedText>
        <ThemedText type="eyebrow">hoje</ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  barras: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 4,
  },
  coluna: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  legenda: {
    marginTop: Spacing.one,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});
