import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

import type { SituacaoGraduacao } from '../services/graduacao-service';

export function ProgressoGraduacao({ situacao }: { situacao: SituacaoGraduacao }) {
  const theme = useTheme();
  const { atual, proxima, treinos, apto } = situacao;
  if (!atual) return <ThemedText type="small" themeColor="textSecondary">Ainda sem graduação registrada.</ThemedText>;
  if (!proxima) return <ThemedText type="small">Graduação máxima. Respeito.</ThemedText>;

  const progresso = proxima.treinosMinimos ? Math.min(1, treinos / proxima.treinosMinimos) : 1;
  return (
    <View style={styles.bloco}>
      <View style={[styles.trilho, { backgroundColor: theme.backgroundSelected }]}>
        <View style={[styles.barra, { width: `${progresso * 100}%`, backgroundColor: apto ? theme.success : theme.primary }]} />
      </View>
      <ThemedText type="small" themeColor={apto ? 'success' : 'textSecondary'}>
        {apto
          ? `Apto ao exame de ${proxima.nome.toLowerCase()} (${treinos} treinos)`
          : `${treinos} de ${proxima.treinosMinimos} treinos para o exame de ${proxima.nome.toLowerCase()}`}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  bloco: {
    gap: Spacing.one,
  },
  trilho: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  barra: {
    height: '100%',
    borderRadius: 4,
  },
});
