import { Redirect, Stack } from 'expo-router';

import { opcoesStack } from '@/constants/navegacao';
import { useSessao } from '@/modules/auth';

export default function AuthLayout() {
  const { sessao } = useSessao();
  // Já logado não volta pro login.
  if (sessao) return <Redirect href={sessao.papel === 'kru' ? '/' : '/aluno'} />;

  return (
    <Stack screenOptions={opcoesStack}>
      <Stack.Screen name="entrar" options={{ headerShown: false }} />
      <Stack.Screen name="cadastro" options={{ title: 'Quero ser aluno' }} />
      <Stack.Screen name="esqueci-senha" options={{ title: 'Esqueci a senha' }} />
    </Stack>
  );
}
