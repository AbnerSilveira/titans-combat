import { Link, router } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, View } from 'react-native';

import { AvisoPrototipo } from '@/components/aviso-prototipo';
import { Botao } from '@/components/botao';
import { Logo } from '@/components/logo';
import { Tela } from '@/components/tela';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { CampoTexto } from '@/modules/alunos';

import { useSessao } from '../hooks/sessao';
import { authService, ErroLogin, type Sessao } from '../services/auth-service';

export function EntrarPage() {
  const { iniciar } = useSessao();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState<string>();
  const [entrando, setEntrando] = useState(false);

  function seguir(sessao: Sessao) {
    iniciar(sessao);
    router.replace(sessao.papel === 'kru' ? '/' : '/aluno');
  }

  async function entrar() {
    if (!email.trim() || !senha) {
      setErro('Preencha e-mail e senha.');
      return;
    }
    setErro(undefined);
    setEntrando(true);
    try {
      seguir(await authService.entrar(email));
    } catch (e) {
      setErro(e instanceof ErroLogin ? e.message : 'Não deu pra entrar. Tente de novo.');
    } finally {
      setEntrando(false);
    }
  }

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Tela>
        <View style={styles.topo}>
          <Logo tamanho={132} />
          <ThemedText type="title" style={styles.centro}>
            Não é pra qualquer um
          </ThemedText>
        </View>

        <CampoTexto
          rotulo="E-mail"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
          textContentType="emailAddress"
        />
        <CampoTexto
          rotulo="Senha"
          value={senha}
          onChangeText={setSenha}
          secureTextEntry
          autoComplete="current-password"
          textContentType="password"
        />
        {erro && <ThemedText themeColor="danger">{erro}</ThemedText>}
        <Botao titulo="Entrar" onPress={entrar} carregando={entrando} />

        <View style={styles.links}>
          <Link href="/esqueci-senha">
            <ThemedText type="small" themeColor="textSecondary">
              Esqueci minha senha
            </ThemedText>
          </Link>
          <Link href="/cadastro">
            <ThemedText type="smallBold" themeColor="primary">
              Quero ser aluno
            </ThemedText>
          </Link>
        </View>

        <View style={styles.demo}>
          <AvisoPrototipo />
          <ThemedText type="eyebrow">Atalhos da demonstração</ThemedText>
          <View style={styles.atalhos}>
            <View style={styles.flex}>
              <Botao titulo="Entrar como Kru" variante="secundario" onPress={() => seguir(authService.atalhoKru())} />
            </View>
            <View style={styles.flex}>
              <Botao titulo="Entrar como aluno" variante="secundario" onPress={() => seguir(authService.atalhoAluno())} />
            </View>
          </View>
          <ThemedText type="small" themeColor="textSecondary">
            Qualquer senha serve. E-mail começando com &quot;kru&quot; entra como Kru; um aluno aprovado entra com o
            e-mail do cadastro (ex.: ana@exemplo.com).
          </ThemedText>
        </View>
      </Tela>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  topo: {
    alignItems: 'center',
    gap: Spacing.three,
    paddingTop: Spacing.five,
    paddingBottom: Spacing.three,
  },
  centro: {
    textAlign: 'center',
  },
  links: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  demo: {
    marginTop: Spacing.four,
    gap: Spacing.two,
  },
  atalhos: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
});
