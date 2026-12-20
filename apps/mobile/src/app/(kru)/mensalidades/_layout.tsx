import { Stack } from 'expo-router';

export default function MensalidadesLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Mensalidades', headerLargeTitle: true }} />
    </Stack>
  );
}
