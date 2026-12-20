import { router } from 'expo-router';
import { useState } from 'react';

import { AvisoPrototipo } from '@/components/aviso-prototipo';
import { Botao } from '@/components/botao';
import { Card } from '@/components/card';
import { Tela } from '@/components/tela';
import { ThemedText } from '@/components/themed-text';
import { CampoTexto } from '@/modules/alunos';

export function EsqueciSenhaPage() {
  const [email, setEmail] = useState('');
  const [enviado, setEnviado] = useState(false);

  return (
    <Tela>
      <AvisoPrototipo />
      {enviado ? (
        <>
          <Card destaque>
            {/* Mesma resposta exista ou não o e-mail: não entrega quem é aluno. */}
            <ThemedText>Se esse e-mail estiver cadastrado, vai chegar um link pra criar uma senha nova.</ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              No protótipo nada é enviado de verdade.
            </ThemedText>
          </Card>
          <Botao titulo="Voltar pro login" onPress={() => router.back()} />
        </>
      ) : (
        <>
          <ThemedText themeColor="textSecondary">Informe o e-mail da sua conta.</ThemedText>
          <CampoTexto
            rotulo="E-mail"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
          />
          <Botao titulo="Enviar link" desabilitado={!email.trim()} onPress={() => setEnviado(true)} />
        </>
      )}
    </Tela>
  );
}
