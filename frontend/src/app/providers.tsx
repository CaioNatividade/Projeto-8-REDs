import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { isAxiosError } from 'axios';
import type { ReactNode } from 'react';
import { Toaster } from '@/components/ui/sonner';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      // Repetir um 4xx não muda a resposta; só vale para rede e 5xx.
      retry: (tentativas, erro) =>
        tentativas < 2 &&
        !(isAxiosError(erro) && erro.response && erro.response.status < 500),
    },
  },
});

export function Providers({ children }: { children: ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
      {/* Abaixo do cabeçalho (4rem), para não cobrir o botão Sair. */}
      <Toaster
        position="top-center"
        offset={{ top: '4.5rem' }}
        mobileOffset={{ top: '4.5rem' }}
      />
    </QueryClientProvider>
  );
}
