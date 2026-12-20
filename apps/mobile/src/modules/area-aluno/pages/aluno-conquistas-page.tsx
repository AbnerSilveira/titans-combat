import { formatarDiaMes } from '@titans/shared';
import { StyleSheet, View } from 'react-native';

import { AvisoPrototipo } from '@/components/aviso-prototipo';
import { Card } from '@/components/card';
import { Carregando } from '@/components/estado-tela';
import { Tela } from '@/components/tela';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useAlunoLogadoId } from '@/modules/auth';
import { useFrequenciaAluno } from '@/modules/frequencia';
import { Prajied, ProgressoGraduacao, useGraduacaoAluno } from '@/modules/graduacao';

import { calcularConquistas } from '../utils/conquistas';

export function AlunoConquistasPage() {
  const theme = useTheme();
  const alunoId = useAlunoLogadoId();
  const graduacao = useGraduacaoAluno(alunoId);
  const frequencia = useFrequenciaAluno(alunoId);

  if (!graduacao.data || !frequencia.data) return <Carregando />;

  const conquistas = calcularConquistas({
    checkins: frequencia.data.checkins,
    sequenciaSemanas: frequencia.data.sequenciaSemanas,
    graduacoes: graduacao.data.historico.length,
  });
  const feitas = conquistas.filter((c) => c.conquistada).length;

  return (
    <Tela>
      <AvisoPrototipo tipo="previa" />

      <Card destaque>
        <ThemedText type="eyebrow">Graduação atual</ThemedText>
        {graduacao.data.atual && <Prajied graduacao={graduacao.data.atual} grande />}
        <ProgressoGraduacao situacao={graduacao.data} />
      </Card>

      <ThemedText type="heading">Histórico</ThemedText>
      {graduacao.data.historico.map((g) => (
        <Card key={g.id} style={styles.linha}>
          <Prajied graduacao={g.graduacao} />
          <ThemedText type="small" themeColor="textSecondary">
            {formatarDiaMes(g.data)}/{g.data.slice(0, 4)}
          </ThemedText>
        </Card>
      ))}

      <ThemedText type="heading">
        Conquistas {feitas}/{conquistas.length}
      </ThemedText>
      <View style={styles.grade}>
        {conquistas.map((c) => (
          <Card
            key={c.id}
            style={[styles.conquista, !c.conquistada && { opacity: 0.35 }, c.conquistada && { borderColor: theme.primary }]}>
            <ThemedText style={styles.icone}>{c.icone}</ThemedText>
            <ThemedText type="smallBold">{c.titulo}</ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              {c.descricao}
            </ThemedText>
          </Card>
        ))}
      </View>
    </Tela>
  );
}

const styles = StyleSheet.create({
  linha: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  grade: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.three,
  },
  conquista: {
    width: '47%',
    flexGrow: 1,
    gap: Spacing.one,
  },
  icone: {
    fontSize: 28,
    lineHeight: 34,
  },
});
