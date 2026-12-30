import { PlusIcon, Trash2Icon } from 'lucide-react';
import { Link } from 'react-router';
import { toast } from 'sonner';
import { Carregando } from '@/components/shared/Carregando';
import { EstadoErro } from '@/components/shared/EstadoErro';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useExcluirRecurso } from '@/hooks/mutations/recurso/useExcluirRecurso';
import { useUsuarioAtual } from '@/hooks/queries/auth/useUsuarioAtual';
import { useMeusRecursos } from '@/hooks/queries/recurso/useMeusRecursos';
import { mensagemDeErro } from '@/lib/erros';
import { ROTULO_CURADORIA, ROTULO_MIDIA } from '@/types/recurso';

export function PerfilPage() {
  const { data: usuario } = useUsuarioAtual();
  const {
    data: recursos,
    error,
    isPending,
    isError,
    refetch,
  } = useMeusRecursos();
  const excluir = useExcluirRecurso();

  function remover(id: string, titulo: string) {
    excluir.mutate(id, {
      onSuccess: () => toast.success(`"${titulo}" foi excluído.`),
      onError: (erro) =>
        toast.error(mensagemDeErro(erro, 'Não foi possível excluir.')),
    });
  }

  return (
    <>
      <title>Meu perfil · REDs</title>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Meu perfil</h1>
          {usuario && (
            <p className="text-sm text-muted-foreground">
              {usuario.nome} · {usuario.email} · {usuario.perfil}
            </p>
          )}
        </div>
        <Button asChild>
          <Link to="/enviar">
            <PlusIcon aria-hidden />
            Enviar novo recurso
          </Link>
        </Button>
      </div>

      <h2 className="mb-3 text-lg font-medium">Meus recursos submetidos</h2>
      {isPending && <Carregando />}
      {isError && (
        <EstadoErro
          mensagem={mensagemDeErro(
            error,
            'Não foi possível carregar seus recursos.',
          )}
          aoTentarNovamente={() => void refetch()}
        />
      )}
      {recursos?.length === 0 && (
        <p className="rounded-md border p-6 text-center text-sm text-muted-foreground">
          Você ainda não enviou nenhum recurso.
        </p>
      )}
      {recursos && recursos.length > 0 && (
        <ul className="divide-y border-y">
          {recursos.map((recurso) => (
            <li
              key={recurso.id}
              className="flex flex-wrap items-center justify-between gap-3 py-3"
            >
              <div>
                <Link
                  to={`/recursos/${recurso.id}`}
                  className="font-medium hover:text-primary hover:underline underline-offset-4"
                >
                  {recurso.titulo}
                </Link>
                <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                  <span>{ROTULO_MIDIA[recurso.tipoMidia]}</span>
                  <Badge variant="outline">
                    {ROTULO_CURADORIA[recurso.statusCuradoria]}
                  </Badge>
                  {recurso.bloqueadoModeracao && (
                    <Badge variant="destructive">Bloqueado</Badge>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button asChild variant="outline" size="sm">
                  <Link to={`/recursos/${recurso.id}`}>Ver</Link>
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  aria-label={`Excluir ${recurso.titulo}`}
                  disabled={excluir.isPending}
                  onClick={() => remover(recurso.id, recurso.titulo)}
                >
                  <Trash2Icon className="size-4" aria-hidden />
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
