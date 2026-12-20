import { StyleSheet, Text, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { FontesMarca, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

/** Selo pequeno pra marcar o que é prévia de uma próxima fase. */
export function SeloEmBreve() {
  const theme = useTheme();
  return (
    <View style={[styles.selo, { backgroundColor: theme.primary }]}>
      <Text style={[styles.texto, { color: theme.onPrimary }]}>EM BREVE</Text>
    </View>
  );
}

/** Título de seção com o selo ao lado. */
export function TituloPrevia({ children }: { children: string }) {
  return (
    <View style={styles.titulo}>
      <ThemedText type="heading">{children}</ThemedText>
      <SeloEmBreve />
    </View>
  );
}

const styles = StyleSheet.create({
  selo: {
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  texto: {
    fontFamily: FontesMarca.bold,
    fontSize: 12,
    letterSpacing: 1,
  },
  titulo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
});
