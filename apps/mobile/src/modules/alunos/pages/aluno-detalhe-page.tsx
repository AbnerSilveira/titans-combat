import { formatarTelefone } from '@titans/shared';
import { Stack, useLocalSearchParams } from 'expo-router';
import { Linking, StyleSheet, View } from 'react-native';

import { AvisoPrototipo } from '@/components/aviso-prototipo';
import { Badge } from '@/components/badge';
import { Botao } from '@/components/botao';
import { Card } from '@/components/card';
import { Carregando, Erro, Vazio } from '@/components/estado-tela';
import { Tela } from '@/components/tela';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { MensalidadeItem, useMensalidadesDoAluno } from '@/modules/mensalidades';
import { usePlanos } from '@/modules/planos';

import { useAluno, useAprovarAluno } from '../hooks/use-alunos';
import { SITUACAO } from '../utils/situacao';

export function AlunoDetalhePage() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: aluno, isPending, isError, refetch } = useAluno(id);
  const { data: planos = [] } = usePlanos();
  const mensalidades = useMensalidadesDoAluno(id);
  const aprovar = useAprovarAluno();

  if (isPending) return <Carregando />;
  if (isError || !aluno) return <Erro mensagem="Aluno não encontrado." onTentarDeNovo={refetch} />;

  const plano = planos.find((p) => p.id === aluno.planoId);
  const situacao = SITUACAO[aluno.situacao];

  return (
    <Tela>
      <Stack.Screen options={{ title: aluno.nome.split(' ')[0] }} />
      <AvisoPrototipo />

      <Card>
        <ThemedText type="heading">{aluno.nome}</ThemedText>
        <Badge texto={situacao.texto} tom={situacao.tom} />
        <Info rotulo="Telefone" valor={formatarTelefone(aluno.telefone)} />
        {aluno.email && <Info rotulo="E-mail" valor={aluno.email} />}
        <Info rotulo="Plano" valor={plano?.nome ?? '—'} />
        <Info rotulo="Vencimento" valor={`Todo dia ${aluno.diaVencimento}`} />
      </Card>

      {aluno.situacao === 'pendente' && (
        <Botao titulo="Aprovar cadastro" onPress={() => aprovar.mutate(aluno.id)} carregando={aprovar.isPending} />
      )}
      <Botao
        titulo="Chamar no WhatsApp"
        variante="secundario"
        onPress={() => Linking.openURL(`https://wa.me/55${aluno.telefone}`)}
      />

      <ThemedText type="heading">Mensalidades</ThemedText>
      {mensalidades.isPending && <Carregando />}
      {mensalidades.data?.length === 0 && <Vazio mensagem="Nenhuma mensalidade ainda." />}
      {mensalidades.data?.map((m) => (
        <MensalidadeItem key={m.id} mensalidade={m} mostrarCompetencia />
      ))}
    </Tela>
  );
}

function Info({ rotulo, valor }: { rotulo: string; valor: string }) {
  return (
    <View style={styles.info}>
      <ThemedText type="small" themeColor="textSecondary">
        {rotulo}
      </ThemedText>
      <ThemedText type="small">{valor}</ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  info: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: Spacing.two,
  },
});
