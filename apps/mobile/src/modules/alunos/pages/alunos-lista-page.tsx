import { router } from 'expo-router';
import { useMemo, useState } from 'react';

import { AvisoPrototipo } from '@/components/aviso-prototipo';
import { Botao } from '@/components/botao';
import { Carregando, Erro, Vazio } from '@/components/estado-tela';
import { Tela } from '@/components/tela';
import { ThemedText } from '@/components/themed-text';
import { usePlanos } from '@/modules/planos';

import { AlunoItem } from '../components/aluno-item';
import { CampoTexto } from '../components/campo-texto';
import { useAlunos } from '../hooks/use-alunos';

export function AlunosListaPage() {
  const { data: alunos, isPending, isError, refetch, isRefetching } = useAlunos();
  const { data: planos = [] } = usePlanos();
  const [busca, setBusca] = useState('');

  const { pendentes, outros } = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    const filtrados = (alunos ?? []).filter((a) => a.nome.toLowerCase().includes(termo));
    return {
      pendentes: filtrados.filter((a) => a.situacao === 'pendente'),
      outros: filtrados.filter((a) => a.situacao !== 'pendente'),
    };
  }, [alunos, busca]);

  const nomePlano = (planoId: string) => planos.find((p) => p.id === planoId)?.nome;

  return (
    <Tela onRefresh={refetch} refreshing={isRefetching}>
      <AvisoPrototipo />
      <Botao titulo="+ Novo aluno" onPress={() => router.push('/alunos/novo')} />
      <CampoTexto rotulo="Buscar" value={busca} onChangeText={setBusca} placeholder="Nome do aluno" />

      {isPending && <Carregando />}
      {isError && <Erro onTentarDeNovo={refetch} />}

      {pendentes.length > 0 && (
        <>
          <ThemedText type="heading">Aguardando aprovação ({pendentes.length})</ThemedText>
          {pendentes.map((a) => (
            <AlunoItem key={a.id} aluno={a} nomePlano={nomePlano(a.planoId)} />
          ))}
        </>
      )}

      {alunos && (
        <>
          <ThemedText type="heading">Alunos ({outros.length})</ThemedText>
          {outros.length === 0 ? (
            <Vazio mensagem="Nenhum aluno encontrado." />
          ) : (
            outros.map((a) => <AlunoItem key={a.id} aluno={a} nomePlano={nomePlano(a.planoId)} />)
          )}
        </>
      )}
    </Tela>
  );
}
