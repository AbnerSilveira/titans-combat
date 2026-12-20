import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

import { FontesMarca } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

const LOGO = require('@/assets/images/logo-titans.png');

type LogoProps = {
  /** Diâmetro do selo redondo, em pontos. */
  tamanho?: number;
  /** Mostra "TITANS COMBAT" escrito ao lado do selo. */
  comNome?: boolean;
};

/**
 * Selo redondo da Titans. O arquivo atual tem só 150 px de origem (veio de uma imagem do Kru):
 * fica bom em tamanho pequeno; pra ícone do app e splash precisamos do original em alta.
 */
export function Logo({ tamanho = 40, comNome = false }: LogoProps) {
  const theme = useTheme();
  return (
    <View accessibilityRole="image" accessibilityLabel="Titans Combat" style={styles.linha}>
      <Image source={LOGO} style={{ width: tamanho, height: tamanho }} contentFit="contain" />
      {comNome && (
        <View>
          <Text style={[styles.titans, { color: theme.text }]}>TITANS</Text>
          <Text style={[styles.combat, { color: theme.primary }]}>COMBAT</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  linha: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  titans: {
    fontFamily: FontesMarca.extra,
    fontSize: 20,
    lineHeight: 20,
    letterSpacing: 2,
  },
  combat: {
    fontFamily: FontesMarca.bold,
    fontSize: 12,
    lineHeight: 14,
    letterSpacing: 4,
  },
});
