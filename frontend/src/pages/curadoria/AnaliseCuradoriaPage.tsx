import { ArrowLeftIcon } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { toast } from 'sonner';
import { Carregando } from '@/components/shared/Carregando';
import { EstadoErro } from '@/components/shared/EstadoErro';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Field, FieldLabel } from '@/components/ui/field';
import { Textarea } from '@/components/ui/textarea';
import { useDecidirCuradoria } from '@/hooks/mutations/curadoria/useDecidirCuradoria';
import { useRecurso } from '@/hooks/queries/recurso/useRecurso';
import { mensagemDeErro } from '@/lib/erros';
import {
  ROTULO_MIDIA,
  ROTULO_VERIFICACAO,
  rotuloCurricular,
} from '@/types/recurso';

export function AnaliseCuradoriaPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: recurso, error, isPending, isError, refetch } = useRecurso(id);
  const decidir = useDecidirCuradoria();
  const [justificativa, setJustificativa] = useState('');
  const [erroLocal, setErroLocal] = useState('');

  if (isPending) return <Carregando />;
  if (isError) {
    return (
      <EstadoErro
        mensagem={mensagemDeErro(
          error,
          'Não foi possível carregar o recurso.',
        )}
        aoTentarNovamente={() => void refetch()}
      />
    );
  }
  if (!recurso || !id) return null;

  const arquivoBloqueiaAprovacao =
    recurso.material?.origem === 'ARQUIVO' &&
    recurso.material.statusVerificacao !== 'LIBERADO';

  function enviarDecisao(
    resultado: 'APROVADO' | 'AJUSTES_SOLICITADOS' | 'REJEITADO',
  ) {
    setErroLocal('');
    decidir.mutate(
      {
        recursoId: id!,
        payload: {
          resultado,
          justificativa: justificativa.trim() || undefined,
        },
      },
      {
        onSuccess: () => {
          toast.success('Decisão registrada com sucesso.');
          void navigate('/curadoria');
        },
        onError: (erro) => {
          setErroLocal(
            mensagemDeErro(erro, 'Não foi possível registrar a decisão.'),
          );
        },
      },
    );
  }

  return (
    <>
      <title>Análise de curadoria · REDs</title>
      <Button asChild variant="ghost" size="sm" className="mb-4">
        <Link to="/curadoria">
          <ArrowLeftIcon aria-hidden />
          Voltar para a fila
        </Link>
      </Button>

      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <Card>
          <CardHeader>
            <CardTitle>
              <h1 className="text-2xl font-semibold">{recurso.titulo}</h1>
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              {recurso.autor.nome} · {ROTULO_MIDIA[recurso.tipoMidia]} ·{' '}
              {recurso.licenca.codigo}
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="whitespace-pre-line">{recurso.descricao}</p>
            <div className="flex flex-wrap gap-2">
              {recurso.habilidades.map(({ habilidade }) => (
                <Badge key={habilidade.codigo} variant="secondary">
                  {habilidade.codigo}
                  {rotuloCurricular(habilidade)
                    ? ` · ${rotuloCurricular(habilidade)}`
                    : ''}
                </Badge>
              ))}
            </div>
            {recurso.material && (
              <p className="text-sm text-muted-foreground">
                Material: {ROTULO_VERIFICACAO[recurso.material.statusVerificacao]}
                {recurso.material.urlExterna && (
                  <>
                    {' '}
                    ·{' '}
                    <a
                      href={recurso.material.urlExterna}
                      target="_blank"
                      rel="noreferrer"
                      className="text-primary underline"
                    >
                      Abrir link
                    </a>
                  </>
                )}
              </p>
            )}
          </CardContent>
        </Card>

        <Card className="h-fit">
          <CardHeader>
            <CardTitle>
              <h2 className="text-lg">Parecer pedagógico</h2>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {erroLocal && (
              <Alert variant="destructive">
                <AlertDescription>{erroLocal}</AlertDescription>
              </Alert>
            )}
            {arquivoBloqueiaAprovacao && (
              <Alert>
                <AlertDescription>
                  Este anexo ainda não foi liberado pela moderação. A aprovação
                  fica bloqueada até a verificação.
                </AlertDescription>
              </Alert>
            )}
            <Field>
              <FieldLabel htmlFor="parecer">
                Justificativa (obrigatória para ajustes ou rejeição)
              </FieldLabel>
              <Textarea
                id="parecer"
                rows={4}
                value={justificativa}
                onChange={(e) => setJustificativa(e.target.value)}
              />
            </Field>
            <div className="flex flex-col gap-2">
              <Button
                disabled={decidir.isPending || arquivoBloqueiaAprovacao}
                onClick={() => enviarDecisao('APROVADO')}
              >
                Aprovar e conceder selo
              </Button>
              <Button
                variant="outline"
                disabled={decidir.isPending}
                onClick={() => enviarDecisao('AJUSTES_SOLICITADOS')}
              >
                Solicitar ajustes
              </Button>
              <Button
                variant="destructive"
                disabled={decidir.isPending}
                onClick={() => enviarDecisao('REJEITADO')}
              >
                Rejeitar
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
