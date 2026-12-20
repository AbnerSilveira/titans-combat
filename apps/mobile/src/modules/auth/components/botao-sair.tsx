import { router } from 'expo-router';
import { Pressable } from 'react-native';

import { ThemedText } from '@/components/themed-text';

import { useSessao } from '../hooks/sessao';

/** Vai no canto do cabeçalho. */
export function BotaoSair() {
  const { sair } = useSessao();
  return (
    <Pressable
      accessibilityRole="button"
      hitSlop={12}
      onPress={() => {
        sair();
        router.replace('/entrar');
      }}>
      <ThemedText type="smallBold" themeColor="primary">
        Sair
      </ThemedText>
    </Pressable>
  );
}
