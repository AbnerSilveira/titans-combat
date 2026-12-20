import { Stack } from 'expo-router';

import { opcoesStack } from '@/constants/navegacao';

export default function AlunoInicioLayout() {
  return (
    <Stack screenOptions={opcoesStack}>
      <Stack.Screen name="index" options={{ title: 'Minha carteirinha', headerLargeTitle: true }} />
    </Stack>
  );
}
