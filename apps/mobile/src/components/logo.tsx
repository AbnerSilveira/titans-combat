import { StyleSheet, Text, View } from 'react-native';

import { FontesMarca } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

/**
 * Marca em texto, PROVISÓRIA: troca pela logo oficial (assets/images/logo-titans.*) quando o arquivo chegar.
 */
export function Logo({ tamanho = 1 }: { tamanho?: number }) {
  const theme = useTheme();
  return (
    <View accessibilityRole="header" accessibilityLabel="Titans Combat" style={styles.logo}>
      <Text style={[styles.titans, { color: theme.text, fontSize: 40 * tamanho, lineHeight: 40 * tamanho }]}>
        TITANS
      </Text>
      <View style={styles.linha}>
        <View style={[styles.barra, { backgroundColor: theme.primary }]} />
        <Text style={[styles.combat, { color: theme.primary, fontSize: 14 * tamanho }]}>COMBAT</Text>
        <View style={[styles.barra, { backgroundColor: theme.primary }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  logo: {
    alignSelf: 'flex-start',
    alignItems: 'center',
  },
  titans: {
    fontFamily: FontesMarca.extra,
    letterSpacing: 2,
  },
  linha: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'stretch',
  },
  barra: {
    flex: 1,
    height: 2,
  },
  combat: {
    fontFamily: FontesMarca.bold,
    letterSpacing: 4,
  },
});
