import type { Aluno, Graduacao, Plano } from '@titans/shared';
import { StyleSheet, View } from 'react-native';

import { Logo } from '@/components/logo';
import { ThemedText } from '@/components/themed-text';
import { FontesMarca, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { Prajied } from '@/modules/graduacao';

type CarteirinhaProps = {
  aluno: Aluno;
  plano?: Plano;
  graduacao: Graduacao | null;
  emDia: boolean;
};

export function Carteirinha({ aluno, plano, graduacao, emDia }: CarteirinhaProps) {
  const theme = useTheme();
  const matricula = aluno.id.replace(/\D/g, '').padStart(5, '0');

  return (
    <View style={[styles.cartao, { backgroundColor: theme.backgroundElement, borderColor: theme.primary }]}>
      <View style={[styles.faixaTopo, { backgroundColor: theme.primary }]} />
      <View style={styles.topo}>
        <Logo tamanho={52} comNome />
        <View style={[styles.status, { borderColor: emDia ? theme.success : theme.danger }]}>
          <ThemedText type="eyebrow" themeColor={emDia ? 'success' : 'danger'}>
            {emDia ? 'Em dia' : 'Pendente'}
          </ThemedText>
        </View>
      </View>

      <ThemedText style={styles.nome}>{aluno.nome}</ThemedText>

      <View style={styles.linha}>
        <Campo rotulo="Matrícula" valor={`#${matricula}`} />
        <Campo rotulo="Plano" valor={plano?.nome ?? '—'} />
      </View>
      <View style={styles.linha}>
        <View style={styles.campo}>
          <ThemedText type="eyebrow">Graduação</ThemedText>
          {graduacao ? <Prajied graduacao={graduacao} /> : <ThemedText type="smallBold">—</ThemedText>}
        </View>
        <Campo rotulo="Unidade" valor="Laranjeiras" />
      </View>
    </View>
  );
}

function Campo({ rotulo, valor }: { rotulo: string; valor: string }) {
  return (
    <View style={styles.campo}>
      <ThemedText type="eyebrow">{rotulo}</ThemedText>
      <ThemedText type="smallBold">{valor}</ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  cartao: {
    borderRadius: 18,
    borderWidth: 1,
    padding: Spacing.three,
    paddingTop: Spacing.four,
    gap: Spacing.three,
    overflow: 'hidden',
  },
  faixaTopo: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 6,
  },
  topo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  status: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: Spacing.two,
    paddingVertical: 2,
  },
  nome: {
    fontFamily: FontesMarca.bold,
    fontSize: 28,
    lineHeight: 32,
    textTransform: 'uppercase',
  },
  linha: {
    flexDirection: 'row',
    gap: Spacing.three,
  },
  campo: {
    flex: 1,
    gap: 2,
  },
});
