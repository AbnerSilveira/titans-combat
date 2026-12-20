import { Stack } from 'expo-router';

import { Logo } from '@/components/logo';
import { opcoesStack } from '@/constants/navegacao';
import { BotaoSair } from '@/modules/auth';

export default function InicioLayout() {
  return (
    <Stack screenOptions={opcoesStack}>
      <Stack.Screen name="index" options={{ title: 'Início', headerTitle: () => <Logo tamanho={34} comNome />, headerRight: () => <BotaoSair /> }} />
    </Stack>
  );
}
