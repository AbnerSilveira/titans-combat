import { StyleSheet, Text, View } from 'react-native';

import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type TomBadge = 'success' | 'warning' | 'danger' | 'neutral';

export function Badge({ texto, tom }: { texto: string; tom: TomBadge }) {
  const theme = useTheme();
  const cor = tom === 'neutral' ? theme.textSecondary : theme[tom];
  return (
    <View style={[styles.badge, { borderColor: cor }]}>
      <Text style={[styles.texto, { color: cor }]}>{texto}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.half,
    alignSelf: 'flex-start',
  },
  texto: {
    fontSize: 12,
    fontWeight: 600,
  },
});
