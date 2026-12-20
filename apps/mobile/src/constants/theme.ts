/**
 * Identidade visual da Titans: preto, vermelho e branco (cartazes e logo do CT).
 * O app é sempre escuro. `Colors.light` existe só pra manter a mesma forma do template.
 */
import '@/global.css';

import { Platform } from 'react-native';

const Cores = {
  text: '#F5F5F5',
  textSecondary: '#A1A1AA',
  background: '#0A0A0B',
  backgroundElement: '#151518',
  backgroundSelected: '#1F1F23',
  border: '#27272A',
  primary: '#E1251B',
  onPrimary: '#FFFFFF',
  success: '#22C55E',
  warning: '#F59E0B',
  danger: '#EF4444',
} as const;

export const Colors = { light: Cores, dark: Cores } as const;

export type ThemeColor = keyof typeof Cores;

/** Fontes carregadas no _layout raiz (Barlow Condensed, a mesma pegada "esportiva" dos cartazes). */
export const FontesMarca = {
  semi: 'BarlowCondensed_600SemiBold',
  bold: 'BarlowCondensed_700Bold',
  extra: 'BarlowCondensed_800ExtraBold',
} as const;

export const Fonts = Platform.select({
  ios: { sans: 'system-ui', serif: 'ui-serif', rounded: 'ui-rounded', mono: 'ui-monospace' },
  default: { sans: 'normal', serif: 'serif', rounded: 'normal', mono: 'monospace' },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const MaxContentWidth = 800;
