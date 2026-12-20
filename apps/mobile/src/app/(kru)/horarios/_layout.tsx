import { Stack } from 'expo-router';

export default function HorariosLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Horários', headerLargeTitle: true }} />
    </Stack>
  );
}
