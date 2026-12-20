import { formatarMoeda, formatarTelefone, novoAlunoSchema, type NovoAluno } from '@titans/shared';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Botao } from '@/components/botao';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { usePlanos } from '@/modules/planos';

import { CampoTexto } from './campo-texto';
import { Seletor } from './seletor';

type Erros = Partial<Record<keyof NovoAluno, string>>;

const DIAS_VENCIMENTO = [5, 10, 15, 20, 25];

type AlunoFormProps = {
  onEnviar: (dados: NovoAluno) => void;
  enviando: boolean;
  erroEnvio?: string;
  /** Texto do botão (cadastro pelo CT x pedido do próprio aluno). */
  tituloBotao?: string;
  /** No pedido do próprio aluno o e-mail vira obrigatório (é o login dele). */
  emailObrigatorio?: boolean;
};

export function AlunoForm({
  onEnviar,
  enviando,
  erroEnvio,
  tituloBotao = 'Cadastrar aluno',
  emailObrigatorio = false,
}: AlunoFormProps) {
  const { data: planos = [] } = usePlanos();
  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');
  const [email, setEmail] = useState('');
  const [planoId, setPlanoId] = useState<string>();
  const [diaVencimento, setDiaVencimento] = useState<number>(10);
  const [erros, setErros] = useState<Erros>({});

  function enviar() {
    const resultado = novoAlunoSchema.safeParse({
      nome,
      telefone,
      email: email.trim() || undefined,
      planoId,
      diaVencimento,
    });
    const semEmail = emailObrigatorio && !email.trim();
    if (!resultado.success || semEmail) {
      const novosErros: Erros = semEmail ? { email: 'Informe o e-mail: ele vai ser o seu login' } : {};
      for (const issue of resultado.error?.issues ?? []) {
        const campo = issue.path[0] as keyof NovoAluno;
        novosErros[campo] ??= campo === 'planoId' ? 'Escolha um plano' : issue.message;
      }
      setErros(novosErros);
      return;
    }
    setErros({});
    onEnviar(resultado.data);
  }

  return (
    <View style={styles.form}>
      <CampoTexto
        rotulo="Nome completo"
        value={nome}
        onChangeText={setNome}
        autoCapitalize="words"
        autoComplete="name"
        erro={erros.nome}
      />
      <CampoTexto
        rotulo="Telefone (WhatsApp)"
        value={formatarTelefone(telefone)}
        onChangeText={(texto) => setTelefone(texto.replace(/\D/g, '').slice(0, 11))}
        keyboardType="phone-pad"
        autoComplete="tel"
        placeholder="(11) 98765-4321"
        erro={erros.telefone}
      />
      <CampoTexto
        rotulo={emailObrigatorio ? 'E-mail' : 'E-mail (opcional)'}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
        erro={erros.email}
      />
      <Seletor
        rotulo="Plano"
        opcoes={planos.map((p) => ({ valor: p.id, rotulo: `${p.nome} · ${formatarMoeda(p.valorCentavos)}` }))}
        valor={planoId}
        onChange={setPlanoId}
        erro={erros.planoId}
      />
      <Seletor
        rotulo="Dia do vencimento"
        opcoes={DIAS_VENCIMENTO.map((dia) => ({ valor: dia, rotulo: `Dia ${dia}` }))}
        valor={diaVencimento}
        onChange={setDiaVencimento}
        erro={erros.diaVencimento}
      />
      {erroEnvio && <ThemedText themeColor="danger">{erroEnvio}</ThemedText>}
      <Botao titulo={tituloBotao} onPress={enviar} carregando={enviando} />
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: Spacing.three,
  },
});
