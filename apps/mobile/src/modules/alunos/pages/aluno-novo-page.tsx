import { router } from 'expo-router';

import { Tela } from '@/components/tela';

import { AlunoForm } from '../components/aluno-form';
import { useCriarAluno } from '../hooks/use-alunos';

export function AlunoNovoPage() {
  const criar = useCriarAluno();

  return (
    <Tela>
      <AlunoForm
        enviando={criar.isPending}
        erroEnvio={criar.isError ? 'Não deu pra salvar. Tente de novo.' : undefined}
        onEnviar={(dados) =>
          criar.mutate(dados, {
            onSuccess: (aluno) => router.replace({ pathname: '/alunos/[id]', params: { id: aluno.id } }),
          })
        }
      />
    </Tela>
  );
}
