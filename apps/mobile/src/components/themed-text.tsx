import { Platform, StyleSheet, Text, type TextProps } from 'react-native';

import { Fonts, FontesMarca, ThemeColor } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type ThemedTextProps = TextProps & {
  type?: 'default' | 'title' | 'heading' | 'subtitle' | 'eyebrow' | 'small' | 'smallBold' | 'code';
  themeColor?: ThemeColor;
};

export function ThemedText({ style, type = 'default', themeColor, ...rest }: ThemedTextProps) {
  const theme = useTheme();
  const corPadrao = type === 'eyebrow' ? 'textSecondary' : 'text';
  return <Text style={[{ color: theme[themeColor ?? corPadrao] }, styles[type], style]} {...rest} />;
}

const styles = StyleSheet.create({
  default: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: 500,
  },
  small: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: 500,
  },
  smallBold: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: 700,
  },
  /** Rótulo pequeno em caixa alta, acima de números e seções. */
  eyebrow: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: 700,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  heading: {
    fontFamily: FontesMarca.bold,
    fontSize: 24,
    lineHeight: 28,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  subtitle: {
    fontFamily: FontesMarca.bold,
    fontSize: 36,
    lineHeight: 40,
  },
  title: {
    fontFamily: FontesMarca.extra,
    fontSize: 44,
    lineHeight: 46,
    textTransform: 'uppercase',
  },
  code: {
    fontFamily: Fonts.mono,
    fontWeight: Platform.select({ android: 700 }) ?? 500,
    fontSize: 12,
  },
});
