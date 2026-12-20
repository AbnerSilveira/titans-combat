import { Pressable, StyleSheet, Text, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type Opcao<T> = { valor: T; rotulo: string };

type SeletorProps<T> = {
  rotulo: string;
  opcoes: Opcao<T>[];
  valor: T | undefined;
  onChange: (valor: T) => void;
  erro?: string;
};

/** Grupo de "pílulas" pra escolher uma opção (melhor que dropdown no celular). */
export function Seletor<T extends string | number>({ rotulo, opcoes, valor, onChange, erro }: SeletorProps<T>) {
  const theme = useTheme();
  return (
    <View style={styles.campo}>
      <ThemedText type="smallBold">{rotulo}</ThemedText>
      <View style={styles.opcoes}>
        {opcoes.map((opcao) => {
          const ativo = opcao.valor === valor;
          return (
            <Pressable
              key={String(opcao.valor)}
              accessibilityRole="radio"
              accessibilityState={{ selected: ativo }}
              onPress={() => onChange(opcao.valor)}
              style={[
                styles.pilula,
                { borderColor: ativo ? theme.primary : theme.border },
                ativo && { backgroundColor: theme.primary },
              ]}>
              <Text style={{ color: ativo ? theme.onPrimary : theme.text, fontWeight: 500 }}>{opcao.rotulo}</Text>
            </Pressable>
          );
        })}
      </View>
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
  opcoes: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
  pilula: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
  },
});
