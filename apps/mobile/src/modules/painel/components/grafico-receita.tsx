import { formatarCompetencia, formatarMoeda } from '@titans/shared';
import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

import type { MesReceita } from '../services/painel-service';

const ALTURA = 120;

/** R$ 3.240 -> "3,2k" pra caber em cima da barra. */
function compacto(centavos: number): string {
  const reais = centavos / 100;
  return reais >= 1000 ? `${(reais / 1000).toLocaleString('pt-BR', { maximumFractionDigits: 1 })}k` : String(Math.round(reais));
}

export function GraficoReceita({ meses }: { meses: MesReceita[] }) {
  const theme = useTheme();
  const maximo = Math.max(1, ...meses.map((m) => m.recebidoCentavos + m.pendenteCentavos));

  return (
    <View style={styles.bloco}>
      <View style={[styles.barras, { height: ALTURA + 18 }]}>
        {meses.map((m) => {
          const total = m.recebidoCentavos + m.pendenteCentavos;
          return (
            <View
              key={m.competencia}
              style={styles.coluna}
              accessibilityLabel={`${formatarCompetencia(m.competencia)}: recebido ${formatarMoeda(m.recebidoCentavos)}, pendente ${formatarMoeda(m.pendenteCentavos)}`}>
              <ThemedText type="eyebrow" style={styles.valor}>
                {compacto(total)}
              </ThemedText>
              <View style={styles.pilha}>
                {m.pendenteCentavos > 0 && (
                  <View style={{ height: (m.pendenteCentavos / maximo) * ALTURA, backgroundColor: theme.primary }} />
                )}
                <View style={{ height: (m.recebidoCentavos / maximo) * ALTURA, backgroundColor: theme.text }} />
              </View>
            </View>
          );
        })}
      </View>
      <View style={styles.rotulos}>
        {meses.map((m) => (
          <ThemedText key={m.competencia} type="eyebrow" style={styles.rotulo}>
            {formatarCompetencia(m.competencia).split('/')[0]}
          </ThemedText>
        ))}
      </View>
      <View style={styles.legenda}>
        <Legenda cor={theme.text} texto="Recebido" />
        <Legenda cor={theme.primary} texto="Em aberto / atrasado" />
      </View>
    </View>
  );
}

export function Legenda({ cor, texto }: { cor: string; texto: string }) {
  return (
    <View style={styles.itemLegenda}>
      <View style={[styles.quadrado, { backgroundColor: cor }]} />
      <ThemedText type="small" themeColor="textSecondary">
        {texto}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  bloco: {
    gap: Spacing.one,
  },
  barras: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: Spacing.two,
  },
  coluna: {
    flex: 1,
    alignItems: 'stretch',
  },
  valor: {
    textAlign: 'center',
    marginBottom: 2,
  },
  pilha: {
    borderRadius: 4,
    overflow: 'hidden',
  },
  rotulos: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
  rotulo: {
    flex: 1,
    textAlign: 'center',
  },
  legenda: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.three,
    marginTop: Spacing.one,
  },
  itemLegenda: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
  },
  quadrado: {
    width: 10,
    height: 10,
    borderRadius: 2,
  },
});
