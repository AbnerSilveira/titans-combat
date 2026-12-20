import { Stack } from 'expo-router';

export default function InicioLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Titans Combat', headerLargeTitle: true }} />
    </Stack>
  );
}
