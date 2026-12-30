import { useState } from 'react';
import { Link } from 'react-router';
import { toast } from 'sonner';
import { Carregando } from '@/components/shared/Carregando';
import { EstadoErro } from '@/components/shared/EstadoErro';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useRegistrarOcorrencia } from '@/hooks/mutations/moderacao/useRegistrarOcorrencia';
import { useVerificarArquivo } from '@/hooks/mutations/moderacao/useVerificarArquivo';
import { useRecursosModeracao } from '@/hooks/queries/moderacao/useRecursosModeracao';
import { mensagemDeErro } from '@/lib/erros';
import { ROTULO_CURADORIA, ROTULO_VERIFICACAO } from '@/types/recurso';

export function ModeracaoPage() {
  const [pendentesVerificacao, setPendentesVerificacao] = useState(false);
  const [bloqueados, setBloqueados] = useState(false);
  const { data, error, isPending, isError, refetch } = useRecursosModeracao({
    pendentesVerificacao,
    bloqueados,
  });
  const verificar = useVerificarArquivo();
  const registrar = useRegistrarOcorrencia();

  function alterarVerificacao(
    recursoId: string,
    status: 'LIBERADO' | 'REPROVADO',
  ) {
    verificar.mutate(
      { recursoId, payload: { status } },
      {
        onSuccess: () =>
          toast.success(
            status === 'LIBERADO' ? 'Anexo liberado.' : 'Anexo reprovado.',
          ),
        onError: (erro) =>
          toast.error(
            mensagemDeErro(erro, 'Não foi possível atualizar a verificação.'),
          ),
      },
    );
  }

  function alternarBloqueio(recursoId: string, bloquear: boolean) {
    registrar.mutate(
      {
        recursoId,
        payload: {
          tipo: 'LINK_QUEBRADO',
          acao: bloquear ? 'BLOQUEAR_RECURSO' : 'DESBLOQUEAR_RECURSO',
          detalhes: bloquear
            ? 'Bloqueado preventivamente pela moderação.'
            : 'Desbloqueado após conferência da moderação.',
          bloqueadoModeracao: bloquear,
        },
      },
      {
        onSuccess: () =>
          toast.success(
            bloquear ? 'Recurso bloqueado.' : 'Recurso desbloqueado.',
          ),
        onError: (erro) =>
          toast.error(
            mensagemDeErro(erro, 'Não foi possível registrar ocorrência.'),
          ),
      },
    );
  }

  return (
    <>
      <title>Moderação · REDs</title>
      <h1 className="text-2xl font-semibold">Moderação técnica</h1>
      <p className="mt-1 mb-4 text-muted-foreground">
        Verifique anexos enviados e gerencie bloqueios por spam ou links
        quebrados.
      </p>

      <div className="mb-4 flex flex-wrap gap-2">
        <Button
          variant={pendentesVerificacao ? 'default' : 'outline'}
          size="sm"
          onClick={() => setPendentesVerificacao((v) => !v)}
        >
          Anexos pendentes
        </Button>
        <Button
          variant={bloqueados ? 'default' : 'outline'}
          size="sm"
          onClick={() => setBloqueados((v) => !v)}
        >
          Bloqueados
        </Button>
      </div>

      {isPending && <Carregando />}
      {isError && (
        <EstadoErro
          mensagem={mensagemDeErro(
            error,
            'Não foi possível carregar os recursos.',
          )}
          aoTentarNovamente={() => void refetch()}
        />
      )}
      {data?.length === 0 && (
        <p className="rounded-md border p-6 text-center text-sm text-muted-foreground">
          Nenhum recurso encontrado para este filtro.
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
                <Link
                  to={`/recursos/${recurso.id}`}
                  className="font-medium hover:text-primary hover:underline underline-offset-4"
                >
                  {recurso.titulo}
                </Link>
                <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                  <span>{recurso.autor.nome}</span>
                  <Badge variant="outline">
                    {ROTULO_CURADORIA[recurso.statusCuradoria]}
                  </Badge>
                  {recurso.material && (
                    <Badge variant="secondary">
                      {ROTULO_VERIFICACAO[recurso.material.statusVerificacao]}
                    </Badge>
                  )}
                  {recurso.bloqueadoModeracao && (
                    <Badge variant="destructive">Bloqueado</Badge>
                  )}
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {recurso.material?.origem === 'ARQUIVO' &&
                  recurso.material.statusVerificacao !== 'LIBERADO' && (
                    <Button
                      size="sm"
                      disabled={verificar.isPending}
                      onClick={() => alterarVerificacao(recurso.id, 'LIBERADO')}
                    >
                      Liberar anexo
                    </Button>
                  )}
                {recurso.material?.origem === 'ARQUIVO' &&
                  recurso.material.statusVerificacao !== 'REPROVADO' && (
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={verificar.isPending}
                      onClick={() =>
                        alterarVerificacao(recurso.id, 'REPROVADO')
                      }
                    >
                      Reprovar anexo
                    </Button>
                  )}
                <Button
                  variant={recurso.bloqueadoModeracao ? 'outline' : 'destructive'}
                  size="sm"
                  disabled={registrar.isPending}
                  onClick={() =>
                    alternarBloqueio(recurso.id, !recurso.bloqueadoModeracao)
                  }
                >
                  {recurso.bloqueadoModeracao ? 'Desbloquear' : 'Bloquear'}
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
