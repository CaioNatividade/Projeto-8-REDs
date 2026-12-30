import type { ReactNode } from 'react';

interface Props {
  titulo: string;
  descricao: string;
  acao?: ReactNode;
}

export function EstadoVazio({ titulo, descricao, acao }: Props) {
  return (
    <section className="flex flex-col items-center gap-3 py-16 text-center">
      <h1 className="text-xl font-semibold">{titulo}</h1>
      <p className="max-w-prose text-muted-foreground">{descricao}</p>
      {acao}
    </section>
  );
}
