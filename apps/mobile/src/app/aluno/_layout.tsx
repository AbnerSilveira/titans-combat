import { Redirect } from 'expo-router';

import { AbasAluno } from '@/components/abas';
import { useSessao } from '@/modules/auth';

export default function AlunoLayout() {
  const { sessao } = useSessao();
  if (!sessao) return <Redirect href="/entrar" />;
  if (sessao.papel !== 'aluno') return <Redirect href="/" />;
  return <AbasAluno />;
}
