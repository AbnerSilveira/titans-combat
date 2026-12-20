import { Stack } from 'expo-router';

import { opcoesStack } from '@/constants/navegacao';
import { BotaoSair } from '@/modules/auth';

export default function AlunoInicioLayout() {
  return (
    <Stack screenOptions={opcoesStack}>
      <Stack.Screen name="index" options={{ title: 'Minha carteirinha', headerLargeTitle: true, headerRight: () => <BotaoSair /> }} />
    </Stack>
  );
}
