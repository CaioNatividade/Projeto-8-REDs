import { Link, Outlet, ScrollRestoration, useLocation } from 'react-router';
import { Marca } from '@/components/shared/Marca';
import { Button } from '@/components/ui/button';
import { useUsuarioAtual } from '@/hooks/queries/auth/useUsuarioAtual';
import { encerrarSessao } from '@/lib/token';
import { Navegacao } from './Navegacao';

export function LayoutAplicacao() {
  const { pathname, search } = useLocation();
  const { data: usuario, isLoading } = useUsuarioAtual();

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#conteudo"
        className="sr-only z-50 rounded-md bg-background p-3 focus:not-sr-only focus:absolute focus:top-2 focus:left-2"
      >
        Ir para o conteúdo
      </a>
      <header className="border-b">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-8 px-4">
          <Marca />
          <Navegacao usuario={usuario} variante="topo" />
          <div className="ml-auto flex min-w-0 items-center gap-3">
            {usuario ? (
              <>
                <span className="hidden truncate text-sm text-muted-foreground sm:block">
                  {usuario.nome}
                </span>
                <Button variant="outline" onClick={() => encerrarSessao('/')}>
                  Sair
                </Button>
              </>
            ) : (
              !isLoading && (
                <Button asChild>
                  <Link to="/entrar" state={{ de: pathname + search }}>
                    Entrar
                  </Link>
                </Button>
              )
            )}
          </div>
        </div>
      </header>
      <main
        id="conteudo"
        tabIndex={-1}
        className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 outline-none"
      >
        <Outlet />
      </main>
      {usuario && <Navegacao usuario={usuario} variante="rodape" />}
      <ScrollRestoration />
    </div>
  );
}
