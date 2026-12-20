import { formatarCompetencia } from '@titans/shared';
import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

import type { MesAlunos } from '../services/painel-service';

const ALTURA = 100;

export function GraficoAlunos({ meses }: { meses: MesAlunos[] }) {
  const theme = useTheme();
  const maximo = Math.max(1, ...meses.map((m) => m.ativos));
  const ultimo = meses.length - 1;

  return (
    <View style={styles.bloco}>
      <View style={[styles.barras, { height: ALTURA + 18 }]}>
        {meses.map((m, i) => (
          <View
            key={m.competencia}
            style={styles.coluna}
            accessibilityLabel={`${formatarCompetencia(m.competencia)}: ${m.ativos} alunos, ${m.entradas} entraram, ${m.saidas} saíram`}>
            <ThemedText type="smallBold" style={styles.valor}>
              {m.ativos}
            </ThemedText>
            <View
              style={{
                height: (m.ativos / maximo) * ALTURA,
                borderRadius: 4,
                backgroundColor: i === ultimo ? theme.primary : theme.backgroundSelected,
              }}
            />
          </View>
        ))}
      </View>
      <View style={styles.linha}>
        {meses.map((m) => (
          <View key={m.competencia} style={styles.celula}>
            <ThemedText type="eyebrow">{formatarCompetencia(m.competencia).split('/')[0]}</ThemedText>
            <ThemedText type="small" themeColor="success" style={styles.centro}>
              +{m.entradas}
            </ThemedText>
            <ThemedText type="small" themeColor={m.saidas ? 'danger' : 'textSecondary'} style={styles.centro}>
              −{m.saidas}
            </ThemedText>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bloco: {
    gap: Spacing.one,
  },
  barras: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: Spacing.two,
  },
  coluna: {
    flex: 1,
  },
  valor: {
    textAlign: 'center',
  },
  linha: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
  celula: {
    flex: 1,
    alignItems: 'center',
  },
  centro: {
    textAlign: 'center',
  },
});
