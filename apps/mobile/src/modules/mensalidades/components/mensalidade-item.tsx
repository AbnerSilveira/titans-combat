import { formatarCompetencia, formatarDiaMes, formatarMoeda, type StatusMensalidade } from '@titans/shared';
import { StyleSheet, View } from 'react-native';

import { Badge, type TomBadge } from '@/components/badge';
import { Botao } from '@/components/botao';
import { Card } from '@/components/card';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';

import { useAlternarPagamento } from '../hooks/use-mensalidades';
import type { MensalidadeComAluno } from '../services/mensalidades-service';

const STATUS: Record<StatusMensalidade, { texto: string; tom: TomBadge }> = {
  paga: { texto: 'Paga', tom: 'success' },
  'em-aberto': { texto: 'Em aberto', tom: 'neutral' },
  atrasada: { texto: 'Atrasada', tom: 'danger' },
};

type MensalidadeItemProps = {
  mensalidade: MensalidadeComAluno;
  /** Na tela do aluno o título é o mês; na lista do mês, o nome do aluno. */
  mostrarCompetencia?: boolean;
};

export function MensalidadeItem({ mensalidade: m, mostrarCompetencia }: MensalidadeItemProps) {
  const alternar = useAlternarPagamento();
  const status = STATUS[m.status];
  const pagando = alternar.isPending && alternar.variables?.id === m.id;

  return (
    <Card style={styles.linha}>
      <View style={styles.textos}>
        <ThemedText type="smallBold">{mostrarCompetencia ? formatarCompetencia(m.competencia) : m.alunoNome}</ThemedText>
        <ThemedText type="small" themeColor="textSecondary">
          {formatarMoeda(m.valorCentavos)} · vence {formatarDiaMes(m.vencimento)}
          {m.pagoEm ? ` · pago ${formatarDiaMes(m.pagoEm)}` : ''}
        </ThemedText>
        <Badge texto={status.texto} tom={status.tom} />
      </View>
      <Botao
        compacto
        titulo={m.pagoEm ? 'Desfazer' : 'Recebi'}
        variante={m.pagoEm ? 'secundario' : 'primario'}
        carregando={pagando}
        onPress={() => alternar.mutate({ id: m.id, pagar: !m.pagoEm })}
      />
    </Card>
  );
}

const styles = StyleSheet.create({
  linha: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  textos: {
    flex: 1,
    gap: Spacing.one,
  },
});
