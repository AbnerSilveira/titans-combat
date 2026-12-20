import { NOMES_DIAS } from '@titans/shared';
import { StyleSheet, Text, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { useTheme } from '@/hooks/use-theme';

import type { Lotacao } from '../services/frequencia-service';

/** Mapa de calor: linhas = horários, colunas = dias. Quanto mais vermelho, mais cheia a aula. */
export function MapaLotacao({ lotacao }: { lotacao: Lotacao }) {
  const theme = useTheme();
  const { dias, horarios, media, maximo } = lotacao;

  return (
    <View style={styles.tabela}>
      <View style={styles.linha}>
        <View style={styles.colHora} />
        {dias.map((d) => (
          <ThemedText key={d} type="eyebrow" style={styles.cabecalho}>
            {NOMES_DIAS[d].slice(0, 3)}
          </ThemedText>
        ))}
      </View>
      {horarios.map((h) => (
        <View key={h} style={styles.linha}>
          <ThemedText type="eyebrow" style={styles.colHora}>
            {h}
          </ThemedText>
          {dias.map((d) => {
            const valor = media[`${d}-${h}`];
            if (valor === undefined) return <View key={d} style={styles.celula} />;
            const intensidade = valor / maximo;
            return (
              <View
                key={d}
                accessibilityLabel={`${NOMES_DIAS[d]} ${h}: média de ${valor} alunos`}
                style={[
                  styles.celula,
                  {
                    backgroundColor: theme.primary,
                    opacity: 0.18 + intensidade * 0.82,
                  },
                ]}>
                <Text style={[styles.numero, { color: theme.onPrimary }]}>{Math.round(valor)}</Text>
              </View>
            );
          })}
        </View>
      ))}
      <ThemedText type="small" themeColor="textSecondary">
        Média de alunos por aula nas últimas 8 semanas.
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  tabela: {
    gap: 3,
  },
  linha: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  colHora: {
    width: 44,
  },
  cabecalho: {
    flex: 1,
    textAlign: 'center',
  },
  celula: {
    flex: 1,
    height: 26,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  numero: {
    fontSize: 12,
    fontWeight: 700,
  },
});
