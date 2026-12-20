import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';

import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type BotaoProps = {
  titulo: string;
  onPress: () => void;
  variante?: 'primario' | 'secundario';
  carregando?: boolean;
  desabilitado?: boolean;
  compacto?: boolean;
};

export function Botao({ titulo, onPress, variante = 'primario', carregando, desabilitado, compacto }: BotaoProps) {
  const theme = useTheme();
  const primario = variante === 'primario';
  const inativo = desabilitado || carregando;
  const corTexto = primario ? theme.onPrimary : theme.primary;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!inativo, busy: !!carregando }}
      disabled={inativo}
      onPress={onPress}
      style={({ pressed }) => [
        styles.botao,
        compacto && styles.compacto,
        primario ? { backgroundColor: theme.primary } : { borderColor: theme.primary, borderWidth: 1 },
        (pressed || inativo) && { opacity: 0.6 },
      ]}>
      {carregando ? (
        <ActivityIndicator color={corTexto} />
      ) : (
        <Text style={[styles.texto, compacto && styles.textoCompacto, { color: corTexto }]}>{titulo}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  botao: {
    minHeight: 48,
    borderRadius: Spacing.two,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.three,
  },
  compacto: {
    minHeight: 36,
    paddingHorizontal: Spacing.two,
  },
  texto: {
    fontSize: 16,
    fontWeight: 600,
  },
  textoCompacto: {
    fontSize: 14,
  },
});
