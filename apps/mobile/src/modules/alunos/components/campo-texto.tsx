import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type CampoTextoProps = TextInputProps & { rotulo: string; erro?: string };

export function CampoTexto({ rotulo, erro, style, ...rest }: CampoTextoProps) {
  const theme = useTheme();
  return (
    <View style={styles.campo}>
      <ThemedText type="smallBold">{rotulo}</ThemedText>
      <TextInput
        placeholderTextColor={theme.textSecondary}
        style={[
          styles.input,
          { color: theme.text, backgroundColor: theme.backgroundElement, borderColor: erro ? theme.danger : theme.border },
          style,
        ]}
        {...rest}
      />
      {erro && (
        <ThemedText type="small" themeColor="danger">
          {erro}
        </ThemedText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  campo: {
    gap: Spacing.one,
  },
  input: {
    minHeight: 48,
    borderWidth: 1,
    borderRadius: Spacing.two,
    paddingHorizontal: Spacing.three,
    fontSize: 16,
  },
});
