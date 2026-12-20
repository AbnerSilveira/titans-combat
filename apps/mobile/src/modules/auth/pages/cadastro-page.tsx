import { router } from 'expo-router';
import { useState } from 'react';

import { AvisoPrototipo } from '@/components/aviso-prototipo';
import { Botao } from '@/components/botao';
import { Card } from '@/components/card';
import { Tela } from '@/components/tela';
import { ThemedText } from '@/components/themed-text';
import { AlunoForm, useSolicitarCadastro } from '@/modules/alunos';

export function CadastroPage() {
  const solicitar = useSolicitarCadastro();
  const [enviadoPara, setEnviadoPara] = useState<string>();

  if (enviadoPara) {
    return (
      <Tela>
        <Card destaque>
          <ThemedText type="heading">Pedido enviado!</ThemedText>
          <ThemedText>
            Agora o CT confere seus dados e aprova o cadastro. Depois disso, é só entrar com {enviadoPara}.
          </ThemedText>
        </Card>
        <Botao titulo="Voltar pro login" onPress={() => router.back()} />
      </Tela>
    );
  }

  return (
    <Tela>
      <AvisoPrototipo />
      <ThemedText themeColor="textSecondary">
        Preencha seus dados. O cadastro só libera depois que o CT aprovar.
      </ThemedText>
      <AlunoForm
        tituloBotao="Enviar pedido"
        emailObrigatorio
        enviando={solicitar.isPending}
        erroEnvio={solicitar.isError ? 'Não deu pra enviar. Tente de novo.' : undefined}
        onEnviar={(dados) => solicitar.mutate(dados, { onSuccess: (aluno) => setEnviadoPara(aluno.email) })}
      />
    </Tela>
  );
}
