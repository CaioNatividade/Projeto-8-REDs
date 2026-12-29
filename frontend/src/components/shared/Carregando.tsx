import { Loader2Icon } from 'lucide-react';

export function Carregando() {
  return (
    <div role="status" className="flex justify-center py-16">
      <Loader2Icon className="size-6 animate-spin text-primary" aria-hidden />
      <span className="sr-only">Carregando…</span>
    </div>
  );
}
