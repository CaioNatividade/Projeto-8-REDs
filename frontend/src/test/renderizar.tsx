import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ReactNode } from 'react';
import { createMemoryRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { rotas } from '@/app/router';
import { Toaster } from '@/components/ui/sonner';

export function renderizar(ui: ReactNode) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return {
    usuario: userEvent.setup(),
    ...render(
      <QueryClientProvider client={queryClient}>
        {ui}
        <Toaster />
      </QueryClientProvider>,
    ),
  };
}

/** Abre a aplicação com as rotas reais, no endereço informado. */
export function abrir(endereco: string) {
  const router = createMemoryRouter(rotas, { initialEntries: [endereco] });
  return { router, ...renderizar(<RouterProvider router={router} />) };
}
