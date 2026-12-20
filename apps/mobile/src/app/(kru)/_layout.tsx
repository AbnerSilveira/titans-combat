import { Redirect } from 'expo-router';

import { AbasKru } from '@/components/abas';
import { useSessao } from '@/modules/auth';

export default function KruLayout() {
  const { sessao } = useSessao();
  if (!sessao) return <Redirect href="/entrar" />;
  if (sessao.papel !== 'kru') return <Redirect href="/aluno" />;
  return <AbasKru />;
}
