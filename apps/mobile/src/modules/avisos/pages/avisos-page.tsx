import { AvisoPrototipo } from '@/components/aviso-prototipo';
import { Carregando, Erro, Vazio } from '@/components/estado-tela';
import { Tela } from '@/components/tela';

import { AvisoForm } from '../components/aviso-form';
import { AvisoItem } from '../components/aviso-item';
import { useAvisos } from '../hooks/use-avisos';

/** Mesma tela pros dois lados: o Kru escreve, o aluno só lê. */
export function AvisosPage({ podeEscrever }: { podeEscrever: boolean }) {
  const { data, isPending, isError, refetch, isRefetching } = useAvisos();

  return (
    <Tela onRefresh={refetch} refreshing={isRefetching}>
      <AvisoPrototipo tipo="previa" />
      {podeEscrever && <AvisoForm />}
      {isPending && <Carregando />}
      {isError && <Erro onTentarDeNovo={refetch} />}
      {data?.length === 0 && <Vazio mensagem="Nenhum aviso por enquanto." />}
      {data?.map((aviso) => (
        <AvisoItem key={aviso.id} aviso={aviso} />
      ))}
    </Tela>
  );
}
