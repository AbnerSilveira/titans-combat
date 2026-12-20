import { formatarDiaMes, type Aviso } from '@titans/shared';
import { StyleSheet, View } from 'react-native';

import { Card } from '@/components/card';
import { ThemedText } from '@/components/themed-text';

export function AvisoItem({ aviso }: { aviso: Aviso }) {
  return (
    <Card destaque={aviso.fixado}>
      <View style={styles.topo}>
        <ThemedText type="eyebrow" themeColor={aviso.fixado ? 'primary' : 'textSecondary'}>
          {aviso.fixado ? 'Fixado · ' : ''}
          {aviso.autor} · {formatarDiaMes(aviso.criadoEm.slice(0, 10))}
        </ThemedText>
      </View>
      <ThemedText type="smallBold">{aviso.titulo}</ThemedText>
      <ThemedText type="small" themeColor="textSecondary">
        {aviso.mensagem}
      </ThemedText>
    </Card>
  );
}

const styles = StyleSheet.create({
  topo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});
