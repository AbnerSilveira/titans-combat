import { formatarMoeda } from '@titans/shared';
import { router, type Href } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { AvisoPrototipo } from '@/components/aviso-prototipo';
import { Card } from '@/components/card';
import { Carregando, Erro, Vazio } from '@/components/estado-tela';
import { Tela } from '@/components/tela';
import { ThemedText } from '@/components/themed-text';
import { Spacing, type ThemeColor } from '@/constants/theme';
import { AulaItem } from '@/modules/horarios';

import { usePainel } from '../hooks/use-painel';

export function PainelPage() {
  const { data, isPending, isError, refetch, isRefetching } = usePainel();

  return (
    <Tela onRefresh={refetch} refreshing={isRefetching}>
      <AvisoPrototipo />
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
            <Card>
              <ThemedText type="small" themeColor="textSecondary">
                Recebido este mês
              </ThemedText>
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

          <ThemedText type="heading">Aulas de hoje</ThemedText>
          {data.aulasHoje.length === 0 ? (
            <Vazio mensagem="Sem aula hoje." />
          ) : (
            data.aulasHoje.map((aula) => <AulaItem key={aula.id} aula={aula} />)
          )}
        </>
      )}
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
        <ThemedText type="small" themeColor="textSecondary">
          {rotulo}
        </ThemedText>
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
});
