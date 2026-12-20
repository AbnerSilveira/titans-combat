import { NOMES_DIAS, formatarCompetencia, formatarDiaMes } from '@titans/shared';
import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AvisoPrototipo } from '@/components/aviso-prototipo';
import { Botao } from '@/components/botao';
import { Card } from '@/components/card';
import { TituloPrevia } from '@/components/em-breve';
import { Carregando } from '@/components/estado-tela';
import { Tela } from '@/components/tela';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { ALUNA_PREVIA_ID } from '@/mocks/db';
import { useAluno } from '@/modules/alunos';
import { CalendarioTreinos, useFazerCheckin, useFrequenciaAluno } from '@/modules/frequencia';
import { useGraduacaoAluno } from '@/modules/graduacao';
import { useHorarios } from '@/modules/horarios';
import { useMensalidadesDoAluno } from '@/modules/mensalidades';
import { usePlanos } from '@/modules/planos';

import { Carteirinha } from '../components/carteirinha';
import { proximaAula } from '../utils/proxima-aula';

export function AlunoInicioPage() {
  const id = ALUNA_PREVIA_ID;
  const aluno = useAluno(id);
  const { data: planos = [] } = usePlanos();
  const graduacao = useGraduacaoAluno(id);
  const frequencia = useFrequenciaAluno(id);
  const mensalidades = useMensalidadesDoAluno(id);
  const { data: aulas = [] } = useHorarios();
  const checkin = useFazerCheckin();

  if (aluno.isPending || !aluno.data) return <Carregando />;

  const pendentes = (mensalidades.data ?? []).filter((m) => m.status === 'atrasada');
  const proxima = proximaAula(aulas);
  const freq = frequencia.data;

  return (
    <Tela>
      <AvisoPrototipo tipo="previa" />
      <Botao titulo="‹ Voltar pra visão do Kru" variante="secundario" compacto onPress={() => router.replace('/')} />

      <Carteirinha
        aluno={aluno.data}
        plano={planos.find((p) => p.id === aluno.data.planoId)}
        graduacao={graduacao.data?.atual ?? null}
        emDia={pendentes.length === 0}
      />

      {pendentes.map((m) => (
        <Card key={m.id} destaque>
          <ThemedText type="smallBold" themeColor="danger">
            Mensalidade de {formatarCompetencia(m.competencia)} venceu dia {formatarDiaMes(m.vencimento)}
          </ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            Na Fase 3 dá pra pagar por Pix direto aqui no app.
          </ThemedText>
        </Card>
      ))}

      <TituloPrevia>Check-in</TituloPrevia>
      <Card>
        {freq?.treinouHoje ? (
          <ThemedText type="smallBold" themeColor="success">
            Check-in de hoje feito. Bom treino!
          </ThemedText>
        ) : (
          <>
            <ThemedText type="small" themeColor="textSecondary">
              No app final, você aponta a câmera pro QR code da parede do CT.
            </ThemedText>
            <Botao titulo="Fazer check-in" onPress={() => checkin.mutate(id)} carregando={checkin.isPending} />
          </>
        )}
      </Card>

      <View style={styles.grade}>
        <Card style={styles.item}>
          <ThemedText type="eyebrow">Sequência</ThemedText>
          <ThemedText type="subtitle">🔥 {freq?.sequenciaSemanas ?? '–'}</ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            {freq?.sequenciaSemanas === 1 ? 'semana seguida' : 'semanas seguidas'}
          </ThemedText>
        </Card>
        <Card style={styles.item}>
          <ThemedText type="eyebrow">Este mês</ThemedText>
          <ThemedText type="subtitle">{freq?.totalMes ?? '–'}</ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            treinos
          </ThemedText>
        </Card>
      </View>

      {freq && (
        <Card>
          <ThemedText type="eyebrow">Seus treinos</ThemedText>
          <CalendarioTreinos checkins={freq.checkins} />
        </Card>
      )}

      {proxima && (
        <Card>
          <ThemedText type="eyebrow">Próxima aula</ThemedText>
          <ThemedText type="heading">
            {proxima.emDias === 0 ? 'Hoje' : proxima.emDias === 1 ? 'Amanhã' : NOMES_DIAS[proxima.aula.diaSemana]},{' '}
            {proxima.aula.inicio}
          </ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            {proxima.aula.modalidade} · {proxima.aula.professor}
          </ThemedText>
        </Card>
      )}
    </Tela>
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
