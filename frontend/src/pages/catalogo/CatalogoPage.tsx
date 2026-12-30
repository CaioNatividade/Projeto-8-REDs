import { SlidersHorizontalIcon } from 'lucide-react';
import { EstadoErro } from '@/components/shared/EstadoErro';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Skeleton } from '@/components/ui/skeleton';
import { useRecursos } from '@/hooks/queries/recurso/useRecursos';
import { mensagemDeErro } from '@/lib/erros';
import { cn } from '@/lib/utils';
import { CardRecurso } from './CardRecurso';
import { FiltrosCatalogo } from './FiltrosCatalogo';
import { useFiltrosCatalogo } from './useFiltrosCatalogo';

const GRADE = 'grid gap-4 sm:grid-cols-2 xl:grid-cols-3';

export function CatalogoPage() {
  const { filtros, ativos, alterar, limpar } = useFiltrosCatalogo();
  const { data, error, isPending, isError, isPlaceholderData, refetch } =
    useRecursos(filtros);

  const total = data?.length ?? 0;
  const contagem = total === 1 ? '1 resultado' : `${total} resultados`;
  const formulario = (
    <FiltrosCatalogo filtros={filtros} aoAlterar={alterar} aoLimpar={limpar} />
  );

  return (
    <>
      <title>Buscar recursos · REDs</title>
      <h1 className="mb-6 text-2xl font-semibold">
        O que você vai ensinar amanhã?
      </h1>
      <div className="grid gap-6 md:grid-cols-[16rem_1fr]">
        <aside aria-label="Filtros" className="hidden md:block">
          {formulario}
        </aside>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" className="md:hidden">
              <SlidersHorizontalIcon aria-hidden />
              Filtros{ativos > 0 && ` (${ativos})`}
            </Button>
          </SheetTrigger>
          <SheetContent
            side="bottom"
            className="max-h-[90dvh] overflow-y-auto"
            // Sem isto o foco vai para a busca e o teclado cobre os filtros.
            onOpenAutoFocus={(e) => {
              e.preventDefault();
              (e.currentTarget as HTMLElement).focus();
            }}
          >
            <SheetHeader>
              <SheetTitle>Filtros</SheetTitle>
              <SheetDescription>
                Os resultados mudam conforme você escolhe.
              </SheetDescription>
            </SheetHeader>
            <div className="px-4">{formulario}</div>
            <SheetFooter>
              <SheetClose asChild>
                <Button>Ver {contagem}</Button>
              </SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>

        <section aria-label="Resultados" aria-busy={isPlaceholderData}>
          <p role="status" className="mb-4 text-sm text-muted-foreground">
            {isPending ? 'Buscando recursos…' : !isError && contagem}
          </p>
          {isPending && (
            <div className={GRADE} aria-hidden>
              {[1, 2, 3].map((n) => (
                <Skeleton key={n} className="h-72 rounded-xl" />
              ))}
            </div>
          )}
          {isError && (
            <EstadoErro
              mensagem={mensagemDeErro(
                error,
                'Não foi possível buscar os recursos.',
              )}
              aoTentarNovamente={() => void refetch()}
            />
          )}
          {data?.length === 0 && (
            <div className="flex flex-col items-center gap-4 py-12 text-center">
              <p>Nenhum recurso encontrado com esses filtros.</p>
              {ativos > 0 && (
                <Button variant="outline" onClick={limpar}>
                  Remover filtros
                </Button>
              )}
            </div>
          )}
          {!isError && total > 0 && (
            <ul className={cn(GRADE, isPlaceholderData && 'opacity-60')}>
              {data?.map((recurso) => (
                <li key={recurso.id}>
                  <CardRecurso recurso={recurso} />
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  );
}
