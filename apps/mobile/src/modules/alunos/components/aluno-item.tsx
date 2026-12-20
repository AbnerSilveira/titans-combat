import type { Aluno } from '@titans/shared';
import { formatarTelefone } from '@titans/shared';
import { Link } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { Badge } from '@/components/badge';
import { Card } from '@/components/card';
import { ThemedText } from '@/components/themed-text';

import { SITUACAO } from '../utils/situacao';

export function AlunoItem({ aluno, nomePlano }: { aluno: Aluno; nomePlano?: string }) {
  const situacao = SITUACAO[aluno.situacao];
  return (
    <Link href={{ pathname: '/alunos/[id]', params: { id: aluno.id } }} asChild>
      <Pressable style={({ pressed }) => pressed && { opacity: 0.7 }}>
        <Card style={styles.linha}>
          <View style={styles.textos}>
            <ThemedText type="smallBold">{aluno.nome}</ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              {[nomePlano, formatarTelefone(aluno.telefone)].filter(Boolean).join(' · ')}
            </ThemedText>
          </View>
          {aluno.situacao !== 'ativo' && <Badge texto={situacao.texto} tom={situacao.tom} />}
        </Card>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  linha: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  textos: {
    flex: 1,
    gap: 2,
  },
});
