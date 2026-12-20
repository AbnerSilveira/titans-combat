import type { Stack } from 'expo-router';
import type { ComponentProps } from 'react';

import { Colors, FontesMarca } from '@/constants/theme';

type OpcoesStack = ComponentProps<typeof Stack>['screenOptions'];

/** Cabeçalho padrão de todas as pilhas de telas: fundo preto, título na fonte da marca. */
export const opcoesStack: OpcoesStack = {
  headerStyle: { backgroundColor: Colors.dark.background },
  headerTintColor: Colors.dark.text,
  headerShadowVisible: false,
  headerLargeTitleShadowVisible: false,
  headerTitleStyle: { fontFamily: FontesMarca.bold, fontSize: 20 },
  headerLargeTitleStyle: { fontFamily: FontesMarca.extra, fontSize: 38 },
  contentStyle: { backgroundColor: Colors.dark.background },
};
