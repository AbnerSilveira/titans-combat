import { Stack } from 'expo-router';

import { opcoesStack } from '@/constants/navegacao';

export default function AlunoAvisosLayout() {
  return (
    <Stack screenOptions={opcoesStack}>
      <Stack.Screen name="index" options={{ title: 'Avisos', headerLargeTitle: true }} />
    </Stack>
  );
}
