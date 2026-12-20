import { Stack } from 'expo-router';

import { opcoesStack } from '@/constants/navegacao';

export default function MensalidadesLayout() {
  return (
    <Stack screenOptions={opcoesStack}>
      <Stack.Screen name="index" options={{ title: 'Mensalidades', headerLargeTitle: true }} />
    </Stack>
  );
}
