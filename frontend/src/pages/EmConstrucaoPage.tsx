import { Link } from 'react-router';
import { EstadoVazio } from '@/components/shared/EstadoVazio';
import { Button } from '@/components/ui/button';

export function EmConstrucaoPage({ titulo }: { titulo: string }) {
  return (
    <>
      <title>{`${titulo} · REDs`}</title>
      <EstadoVazio
        titulo={titulo}
        descricao="Esta área está em construção e ainda não pode ser usada."
        acao={
          <Button asChild variant="outline">
            <Link to="/">Buscar recursos</Link>
          </Button>
        }
      />
    </>
  );
}
