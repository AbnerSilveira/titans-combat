import { novoAvisoSchema } from '@titans/shared';
import { useState } from 'react';
import { StyleSheet, Switch, View } from 'react-native';

import { Botao } from '@/components/botao';
import { Card } from '@/components/card';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { CampoTexto } from '@/modules/alunos/components/campo-texto';

import { useCriarAviso } from '../hooks/use-avisos';

export function AvisoForm() {
  const theme = useTheme();
  const criar = useCriarAviso();
  const [titulo, setTitulo] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [fixado, setFixado] = useState(false);
  const [erro, setErro] = useState<string>();

  function publicar() {
    const resultado = novoAvisoSchema.safeParse({ titulo, mensagem, fixado });
    if (!resultado.success) {
      setErro(resultado.error.issues[0]?.message);
      return;
    }
    setErro(undefined);
    criar.mutate(resultado.data, {
      onSuccess: () => {
        setTitulo('');
        setMensagem('');
        setFixado(false);
      },
    });
  }

  return (
    <Card>
      <ThemedText type="eyebrow">Novo aviso pros alunos</ThemedText>
      <CampoTexto rotulo="Título" value={titulo} onChangeText={setTitulo} />
      <CampoTexto
        rotulo="Mensagem"
        value={mensagem}
        onChangeText={setMensagem}
        multiline
        style={styles.mensagem}
        textAlignVertical="top"
      />
      <View style={styles.fixar}>
        <ThemedText type="small">Fixar no topo</ThemedText>
        <Switch value={fixado} onValueChange={setFixado} trackColor={{ true: theme.primary }} />
      </View>
      {erro && (
        <ThemedText type="small" themeColor="danger">
          {erro}
        </ThemedText>
      )}
      <Botao titulo="Publicar" onPress={publicar} carregando={criar.isPending} />
      <ThemedText type="small" themeColor="textSecondary">
        Na versão final, os alunos recebem uma notificação no celular.
      </ThemedText>
    </Card>
  );
}

const styles = StyleSheet.create({
  mensagem: {
    minHeight: 96,
    paddingTop: Spacing.two,
  },
  fixar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});
