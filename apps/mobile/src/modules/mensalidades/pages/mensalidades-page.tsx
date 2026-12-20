import { formatarCompetencia, formatarMoeda } from '@titans/shared';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AvisoPrototipo } from '@/components/aviso-prototipo';
import { Botao } from '@/components/botao';
import { Card } from '@/components/card';
import { Carregando, Erro, Vazio } from '@/components/estado-tela';
import { Tela } from '@/components/tela';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { competenciaAtual, somarMeses } from '@/lib/datas';

import { MensalidadeItem } from '../components/mensalidade-item';
import { useMensalidadesDoMes } from '../hooks/use-mensalidades';

export function MensalidadesPage() {
  const [competencia, setCompetencia] = useState(competenciaAtual);
  const { data, isPending, isError, refetch, isRefetching } = useMensalidadesDoMes(competencia);

  const recebido = (data ?? []).filter((m) => m.pagoEm).reduce((t, m) => t + m.valorCentavos, 0);
  const total = (data ?? []).reduce((t, m) => t + m.valorCentavos, 0);
  const atrasadas = (data ?? []).filter((m) => m.status === 'atrasada').length;

  return (
    <Tela onRefresh={refetch} refreshing={isRefetching}>
      <AvisoPrototipo />

      <View style={styles.mes}>
        <Botao compacto variante="secundario" titulo="‹ Anterior" onPress={() => setCompetencia((c) => somarMeses(c, -1))} />
        <ThemedText type="heading">{formatarCompetencia(competencia)}</ThemedText>
        <Botao compacto variante="secundario" titulo="Próximo ›" onPress={() => setCompetencia((c) => somarMeses(c, 1))} />
      </View>

      {data && data.length > 0 && (
        <Card>
          <ThemedText type="small" themeColor="textSecondary">
            Recebido no mês
          </ThemedText>
          <ThemedText type="subtitle">{formatarMoeda(recebido)}</ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            de {formatarMoeda(total)} · {atrasadas} {atrasadas === 1 ? 'atrasada' : 'atrasadas'}
          </ThemedText>
        </Card>
      )}

      {isPending && <Carregando />}
      {isError && <Erro onTentarDeNovo={refetch} />}
      {data?.length === 0 && <Vazio mensagem="Nenhuma mensalidade neste mês." />}
      {data?.map((m) => (
        <MensalidadeItem key={m.id} mensalidade={m} />
      ))}
    </Tela>
  );
}

const styles = StyleSheet.create({
  mes: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.two,
  },
});
