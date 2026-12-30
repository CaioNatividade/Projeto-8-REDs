import { Link } from 'react-router';
import { Carregando } from '@/components/shared/Carregando';
import { EstadoErro } from '@/components/shared/EstadoErro';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { usePendenciasCuradoria } from '@/hooks/queries/curadoria/usePendenciasCuradoria';
import { mensagemDeErro } from '@/lib/erros';
import { ROTULO_MIDIA, ROTULO_VERIFICACAO } from '@/types/recurso';

export function CuradoriaPage() {
  const { data, error, isPending, isError, refetch } = usePendenciasCuradoria();

  return (
    <>
      <title>Curadoria · REDs</title>
      <h1 className="text-2xl font-semibold">Fila de curadoria</h1>
      <p className="mt-1 mb-6 text-muted-foreground">
        Analise recursos pendentes e conceda o Selo de Qualidade Municipal.
      </p>

      {isPending && <Carregando />}
      {isError && (
        <EstadoErro
          mensagem={mensagemDeErro(
            error,
            'Não foi possível carregar as pendências.',
          )}
          aoTentarNovamente={() => void refetch()}
        />
      )}
      {data?.length === 0 && (
        <p className="rounded-md border p-6 text-center text-sm text-muted-foreground">
          Nenhum recurso pendente de curadoria no momento.
        </p>
      )}
      {data && data.length > 0 && (
        <ul className="divide-y border-y">
          {data.map((recurso) => (
            <li
              key={recurso.id}
              className="flex flex-wrap items-center justify-between gap-3 py-4"
            >
              <div>
                <p className="font-medium">{recurso.titulo}</p>
                <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                  <span>{recurso.autor.nome}</span>
                  <span>· {ROTULO_MIDIA[recurso.tipoMidia]}</span>
                  {recurso.material && (
                    <Badge variant="outline">
                      {ROTULO_VERIFICACAO[recurso.material.statusVerificacao]}
                    </Badge>
                  )}
                </div>
              </div>
              <Button asChild size="sm">
                <Link to={`/curadoria/${recurso.id}`}>Analisar</Link>
              </Button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
