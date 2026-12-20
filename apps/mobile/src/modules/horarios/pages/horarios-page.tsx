import { NOMES_DIAS } from '@titans/shared';

import { AvisoPrototipo } from '@/components/aviso-prototipo';
import { Carregando, Erro } from '@/components/estado-tela';
import { Tela } from '@/components/tela';
import { ThemedText } from '@/components/themed-text';
import { diaSemanaHoje } from '@/lib/datas';

import { AulaItem } from '../components/aula-item';
import { useHorarios } from '../hooks/use-horarios';

export function HorariosPage() {
  const { data, isPending, isError, refetch, isRefetching } = useHorarios();
  const hoje = diaSemanaHoje();
  // Começa pela segunda, que é como a grade costuma ser lida.
  const dias = [1, 2, 3, 4, 5, 6, 0];

  return (
    <Tela onRefresh={refetch} refreshing={isRefetching}>
      <AvisoPrototipo />
      {isPending && <Carregando />}
      {isError && <Erro onTentarDeNovo={refetch} />}
      {data &&
        dias.map((dia) => {
          const aulas = data.filter((a) => a.diaSemana === dia);
          if (aulas.length === 0) return null;
          return [
            <ThemedText key={`t-${dia}`} type="heading" themeColor={dia === hoje ? 'primary' : 'text'}>
              {NOMES_DIAS[dia]}
              {dia === hoje ? ' (hoje)' : ''}
            </ThemedText>,
            ...aulas.map((aula) => <AulaItem key={aula.id} aula={aula} />),
          ];
        })}
    </Tela>
  );
}
