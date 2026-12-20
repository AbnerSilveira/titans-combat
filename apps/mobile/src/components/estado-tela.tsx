import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { Botao } from '@/components/botao';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';

export function Carregando() {
  return (
    <View style={styles.centro}>
      <ActivityIndicator />
    </View>
  );
}

export function Erro({ mensagem, onTentarDeNovo }: { mensagem?: string; onTentarDeNovo?: () => void }) {
  return (
    <View style={styles.centro}>
      <ThemedText themeColor="danger">{mensagem ?? 'Algo deu errado.'}</ThemedText>
      {onTentarDeNovo && <Botao titulo="Tentar de novo" variante="secundario" onPress={onTentarDeNovo} />}
    </View>
  );
}

export function Vazio({ mensagem }: { mensagem: string }) {
  return (
    <View style={styles.centro}>
      <ThemedText themeColor="textSecondary">{mensagem}</ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  centro: {
    paddingVertical: Spacing.five,
    alignItems: 'center',
    gap: Spacing.three,
  },
});
