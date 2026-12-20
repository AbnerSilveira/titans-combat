import { StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

/** Lembrete visível de que nada aqui é salvo de verdade ainda. */
export function AvisoPrototipo() {
  const theme = useTheme();
  return (
    <ThemedView style={[styles.aviso, { borderColor: theme.warning }]}>
      <ThemedText type="small" themeColor="warning">
        Protótipo: os dados são de exemplo e voltam ao início quando o app fecha.
      </ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  aviso: {
    borderWidth: 1,
    borderRadius: Spacing.two,
    padding: Spacing.two,
  },
});
