import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type AvisoPrototipoProps = {
  /** "previa" = tela inteira de uma fase futura. */
  tipo?: 'prototipo' | 'previa';
};

/** Lembrete visível de que nada aqui é salvo de verdade ainda. */
export function AvisoPrototipo({ tipo = 'prototipo' }: AvisoPrototipoProps) {
  const theme = useTheme();
  const cor = tipo === 'previa' ? theme.primary : theme.warning;
  return (
    <View style={[styles.aviso, { borderColor: cor }]}>
      <ThemedText type="small" style={{ color: cor }}>
        {tipo === 'previa'
          ? 'Prévia de uma próxima fase: ainda não entra agora. Os dados são de exemplo.'
          : 'Protótipo: os dados são de exemplo e voltam ao início quando o app fecha.'}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  aviso: {
    borderWidth: 1,
    borderRadius: Spacing.two,
    padding: Spacing.two,
  },
});
