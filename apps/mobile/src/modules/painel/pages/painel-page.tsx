import { formatarMoeda } from '@titans/shared';
import { Link, router, type Href } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { AvisoPrototipo } from '@/components/aviso-prototipo';
import { Botao } from '@/components/botao';
import { Card } from '@/components/card';
import { TituloPrevia } from '@/components/em-breve';
import { Carregando, Erro, Vazio } from '@/components/estado-tela';
import { Tela } from '@/components/tela';
import { ThemedText } from '@/components/themed-text';
import { Spacing, type ThemeColor } from '@/constants/theme';
import { GraficoFrequencia, useResumoFrequencia } from '@/modules/frequencia';
import { Prajied, useAptosAoExame } from '@/modules/graduacao';
import { AulaItem } from '@/modules/horarios';

import { GraficoAlunos } from '../components/grafico-alunos';
import { GraficoReceita } from '../components/grafico-receita';
import { useHistoricoPainel, usePainel } from '../hooks/use-painel';

export function PainelPage() {
  const { data, isPending, isError, refetch, isRefetching } = usePainel();
  const historico = useHistoricoPainel();
  const frequencia = useResumoFrequencia();
  const aptos = useAptosAoExame();

  return (
    <Tela onRefresh={refetch} refreshing={isRefetching}>
      <AvisoPrototipo />
      <Botao titulo="Ver o app como aluno ›" variante="secundario" compacto onPress={() => router.replace('/aluno')} />

      {isPending && <Carregando />}
      {isError && <Erro onTentarDeNovo={refetch} />}
      {data && (
        <>
          <View style={styles.grade}>
            <Numero rotulo="Alunos ativos" valor={data.ativos} destino="/alunos" />
            <Numero
              rotulo="Aguardando aprovação"
              valor={data.pendentes}
              cor={data.pendentes > 0 ? 'warning' : undefined}
              destino="/alunos"
            />
          </View>

          <Pressable onPress={() => router.navigate('/mensalidades')}>
            <Card destaque>
              <ThemedText type="eyebrow">Recebido este mês</ThemedText>
              <ThemedText type="subtitle">{formatarMoeda(data.recebidoMesCentavos)}</ThemedText>
              <ThemedText type="small" themeColor="textSecondary">
                Falta receber {formatarMoeda(data.aReceberMesCentavos)}
              </ThemedText>
              <ThemedText type="smallBold" themeColor={data.atrasadas > 0 ? 'danger' : 'success'}>
                {data.atrasadas === 0
                  ? 'Ninguém atrasado'
                  : `${data.atrasadas} ${data.atrasadas === 1 ? 'mensalidade atrasada' : 'mensalidades atrasadas'}`}
              </ThemedText>
            </Card>
          </Pressable>

          {historico.data && (
            <>
              <ThemedText type="heading">Últimos 6 meses</ThemedText>
              <Card>
                <ThemedText type="eyebrow">Mensalidades</ThemedText>
                <GraficoReceita meses={historico.data.receita} />
              </Card>
              <Card>
                <ThemedText type="eyebrow">Alunos pagantes · entraram / saíram</ThemedText>
                <GraficoAlunos meses={historico.data.alunos} />
              </Card>
            </>
          )}

          <ThemedText type="heading">Aulas de hoje</ThemedText>
          {data.aulasHoje.length === 0 ? (
            <Vazio mensagem="Sem aula hoje." />
          ) : (
            data.aulasHoje.map((aula) => <AulaItem key={aula.id} aula={aula} />)
          )}
        </>
      )}

      <TituloPrevia>Frequência</TituloPrevia>
      {frequencia.data && (
        <>
          <Card>
            <View style={styles.numeros}>
              <View>
                <ThemedText type="eyebrow">Check-ins na semana</ThemedText>
                <ThemedText type="subtitle">{frequencia.data.checkinsSemana}</ThemedText>
              </View>
              <View>
                <ThemedText type="eyebrow">Média por dia de aula</ThemedText>
                <ThemedText type="subtitle">{frequencia.data.mediaPorDia}</ThemedText>
              </View>
            </View>
            <GraficoFrequencia dias={frequencia.data.ultimosDias} />
          </Card>

          {frequencia.data.sumidos.length > 0 && (
            <Card>
              <ThemedText type="eyebrow" themeColor="warning">
                Sumidos (10+ dias sem treinar)
              </ThemedText>
              {frequencia.data.sumidos.map(({ aluno, diasSemTreinar }) => (
                <Link key={aluno.id} href={{ pathname: '/alunos/[id]', params: { id: aluno.id } }}>
                  <ThemedText type="small">
                    {aluno.nome} · {diasSemTreinar === null ? 'nunca treinou' : `${diasSemTreinar} dias`}
                  </ThemedText>
                </Link>
              ))}
              <ThemedText type="small" themeColor="textSecondary">
                Na versão final dá pra mandar um &quot;sentimos sua falta&quot; com um toque.
              </ThemedText>
            </Card>
          )}
        </>
      )}

      <TituloPrevia>Aptos ao exame</TituloPrevia>
      {aptos.data?.length === 0 && <Vazio mensagem="Ninguém apto ao próximo prajied ainda." />}
      {aptos.data?.map(({ aluno, situacao }) => (
        <Link key={aluno.id} href={{ pathname: '/alunos/[id]', params: { id: aluno.id } }} asChild>
          <Pressable>
            <Card style={styles.linha}>
              <View style={styles.textos}>
                <ThemedText type="smallBold">{aluno.nome}</ThemedText>
                <ThemedText type="small" themeColor="textSecondary">
                  {situacao.treinos} treinos desde a última graduação
                </ThemedText>
              </View>
              {situacao.proxima && <Prajied graduacao={situacao.proxima} />}
            </Card>
          </Pressable>
        </Link>
      ))}
    </Tela>
  );
}

function Numero({ rotulo, valor, cor, destino }: { rotulo: string; valor: number; cor?: ThemeColor; destino: Href }) {
  return (
    <Pressable style={styles.item} onPress={() => router.navigate(destino)}>
      <Card>
        <ThemedText type="subtitle" themeColor={cor}>
          {valor}
        </ThemedText>
        <ThemedText type="eyebrow">{rotulo}</ThemedText>
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  grade: {
    flexDirection: 'row',
    gap: Spacing.three,
  },
  item: {
    flex: 1,
  },
  numeros: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: Spacing.three,
  },
  linha: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  textos: {
    flex: 1,
  },
});
