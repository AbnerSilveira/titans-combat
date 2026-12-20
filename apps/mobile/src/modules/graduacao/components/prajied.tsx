import type { Graduacao } from '@titans/shared';
import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

/** Faixinha colorida do prajied + nome. */
export function Prajied({ graduacao, grande }: { graduacao: Graduacao; grande?: boolean }) {
  const theme = useTheme();
  return (
    <View style={styles.linha}>
      <View
        style={[
          styles.faixa,
          grande && styles.faixaGrande,
          { backgroundColor: graduacao.cor, borderColor: theme.border },
        ]}
      />
      <ThemedText type={grande ? 'heading' : 'smallBold'}>{graduacao.nome}</ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  linha: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  faixa: {
    width: 28,
    height: 8,
    borderRadius: 4,
    borderWidth: 1,
  },
  faixaGrande: {
    width: 44,
    height: 12,
    borderRadius: 6,
  },
});
