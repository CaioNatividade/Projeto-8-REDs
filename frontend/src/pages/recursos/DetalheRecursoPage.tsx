import {
  ArrowLeftIcon,
  BadgeCheckIcon,
  ExternalLinkIcon,
  ShieldAlertIcon,
} from 'lucide-react';
import { Link, useParams } from 'react-router';
import { Carregando } from '@/components/shared/Carregando';
import { EstadoErro } from '@/components/shared/EstadoErro';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useRecurso } from '@/hooks/queries/recurso/useRecurso';
import { mensagemDeErro } from '@/lib/erros';
import {
  ROTULO_CURADORIA,
  ROTULO_MIDIA,
  ROTULO_OCORRENCIA,
  ROTULO_VERIFICACAO,
  rotuloCurricular,
} from '@/types/recurso';

export function DetalheRecursoPage() {
  const { id } = useParams();
  const { data: recurso, error, isPending, isError, refetch } = useRecurso(id);

  if (isPending) return <Carregando />;
  if (isError) {
    return (
      <EstadoErro
        mensagem={mensagemDeErro(
          error,
          'Não foi possível carregar este recurso.',
        )}
        aoTentarNovamente={() => void refetch()}
      />
    );
  }
  if (!recurso) return null;

  const link = recurso.material?.urlExterna?.match(/^https?:\/\//i)
    ? recurso.material.urlExterna
    : undefined;
  const aprovado =
    recurso.statusCuradoria === undefined ||
    recurso.statusCuradoria === 'APROVADO';

  return (
    <>
      <title>{recurso.titulo} · REDs</title>
      <div className="mb-4">
        <Button asChild variant="ghost" size="sm">
          <Link to="/">
            <ArrowLeftIcon aria-hidden />
            Voltar ao catálogo
          </Link>
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <Card>
          <CardHeader>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline">{ROTULO_MIDIA[recurso.tipoMidia]}</Badge>
              {recurso.statusCuradoria && (
                <Badge variant={aprovado ? 'default' : 'secondary'}>
                  {ROTULO_CURADORIA[recurso.statusCuradoria]}
                </Badge>
              )}
              {recurso.bloqueadoModeracao && (
                <Badge variant="destructive">
                  <ShieldAlertIcon className="size-3.5" aria-hidden />
                  Bloqueado pela moderação
                </Badge>
              )}
            </div>
            <CardTitle>
              <h1 className="text-2xl font-semibold">{recurso.titulo}</h1>
            </CardTitle>
            <CardDescription>
              Enviado por {recurso.autor.nome}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <p className="whitespace-pre-line">{recurso.descricao}</p>

            <div>
              <h2 className="mb-2 text-sm font-medium">
                Habilidades da BNCC associadas
              </h2>
              <ul className="space-y-2">
                {recurso.habilidades.map(({ habilidade }) => {
                  const rotulo = rotuloCurricular(habilidade);
                  const anos = habilidade.anos
                    .map(({ ano }) => ano.rotulo)
                    .join(', ');
                  return (
                    <li
                      key={habilidade.codigo}
                      className="rounded-md border p-3 text-sm"
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="secondary">{habilidade.codigo}</Badge>
                        {rotulo && (
                          <span className="text-muted-foreground">{rotulo}</span>
                        )}
                        {anos && (
                          <span className="text-muted-foreground">· {anos}</span>
                        )}
                      </div>
                      <p className="mt-1">{habilidade.descricao}</p>
                    </li>
                  );
                })}
              </ul>
            </div>

            {recurso.decisoesCuradoria &&
              recurso.decisoesCuradoria.length > 0 && (
                <div>
                  <h2 className="mb-2 text-sm font-medium">
                    Histórico de curadoria
                  </h2>
                  <ul className="space-y-2">
                    {recurso.decisoesCuradoria.map((decisao) => (
                      <li
                        key={decisao.id}
                        className="rounded-md border p-3 text-sm"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <Badge variant="outline">
                            {ROTULO_CURADORIA[decisao.resultado]}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {decisao.curador.nome} ·{' '}
                            {new Date(decisao.registradaEm).toLocaleDateString(
                              'pt-BR',
                            )}
                          </span>
                        </div>
                        {decisao.justificativa && (
                          <p className="mt-1 text-muted-foreground">
                            {decisao.justificativa}
                          </p>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

            {recurso.ocorrenciasModeracao &&
              recurso.ocorrenciasModeracao.length > 0 && (
                <div>
                  <h2 className="mb-2 text-sm font-medium">
                    Histórico de moderação
                  </h2>
                  <ul className="space-y-2">
                    {recurso.ocorrenciasModeracao.map((ocorrencia) => (
                      <li
                        key={ocorrencia.id}
                        className="rounded-md border p-3 text-sm"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <Badge variant="outline">
                            {ROTULO_OCORRENCIA[ocorrencia.tipo]} ·{' '}
                            {ocorrencia.acao}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {ocorrencia.moderador.nome} ·{' '}
                            {new Date(
                              ocorrencia.registradaEm,
                            ).toLocaleDateString('pt-BR')}
                          </span>
                        </div>
                        <p className="mt-1 text-muted-foreground">
                          {ocorrencia.detalhes}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
          </CardContent>
        </Card>

        <Card className="h-fit">
          <CardHeader>
            <CardTitle>
              <h2 className="text-lg">Acesso e licença</h2>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            {aprovado && !recurso.bloqueadoModeracao && (
              <p className="flex items-center gap-1.5 font-medium text-green-800">
                <BadgeCheckIcon className="size-4" aria-hidden />
                Selo de Qualidade Municipal
              </p>
            )}

            <div>
              <p className="text-muted-foreground">Licença</p>
              <a
                href={recurso.licenca.url}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-primary underline underline-offset-4"
              >
                {recurso.licenca.codigo} — {recurso.licenca.nome}
              </a>
            </div>

            {recurso.material && (
              <div>
                <p className="text-muted-foreground">Material</p>
                <p>{ROTULO_VERIFICACAO[recurso.material.statusVerificacao]}</p>
                {recurso.material.chaveStorage && (
                  <p className="mt-1 break-all font-mono text-xs text-muted-foreground">
                    {recurso.material.chaveStorage}
                  </p>
                )}
              </div>
            )}

            {link ? (
              <Button asChild className="w-full">
                <a href={link} target="_blank" rel="noreferrer">
                  Acessar recurso
                  <ExternalLinkIcon aria-hidden />
                </a>
              </Button>
            ) : (
              <p className="text-muted-foreground">
                Upload direto em storage previsto para a próxima etapa.
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </>
  );
}
