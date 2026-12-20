import { Stack } from 'expo-router';

import { opcoesStack } from '@/constants/navegacao';

export default function AlunoHorariosLayout() {
  return (
    <Stack screenOptions={opcoesStack}>
      <Stack.Screen name="index" options={{ title: 'Horários', headerLargeTitle: true }} />
    </Stack>
  );
}
