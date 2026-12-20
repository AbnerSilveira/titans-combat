import type { Aula } from '@titans/shared';
import { StyleSheet, View } from 'react-native';

import { Card } from '@/components/card';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';

export function AulaItem({ aula }: { aula: Aula }) {
  return (
    <Card style={styles.linha}>
      <ThemedText type="smallBold" style={styles.horario}>
        {aula.inicio}–{aula.fim}
      </ThemedText>
      <View style={styles.textos}>
        <ThemedText type="smallBold">{[aula.modalidade, aula.publico].filter(Boolean).join(' · ')}</ThemedText>
        <ThemedText type="small" themeColor="textSecondary">
          {aula.professor}
        </ThemedText>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  linha: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  horario: {
    minWidth: 96,
  },
  textos: {
    flex: 1,
  },
});
