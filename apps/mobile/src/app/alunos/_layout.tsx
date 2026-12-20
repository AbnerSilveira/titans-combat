import { Stack } from 'expo-router';

export default function AlunosLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Alunos', headerLargeTitle: true }} />
      <Stack.Screen name="[id]" options={{ title: 'Aluno' }} />
      <Stack.Screen name="novo" options={{ title: 'Novo aluno', presentation: 'modal' }} />
    </Stack>
  );
}
