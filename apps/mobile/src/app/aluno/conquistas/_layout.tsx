import { Stack } from 'expo-router';

import { opcoesStack } from '@/constants/navegacao';

export default function AlunoConquistasLayout() {
  return (
    <Stack screenOptions={opcoesStack}>
      <Stack.Screen name="index" options={{ title: 'Conquistas', headerLargeTitle: true }} />
    </Stack>
  );
}
