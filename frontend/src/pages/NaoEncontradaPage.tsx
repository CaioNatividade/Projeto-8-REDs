import { Link } from 'react-router';
import { EstadoVazio } from '@/components/shared/EstadoVazio';
import { Button } from '@/components/ui/button';

export function NaoEncontradaPage() {
  return (
    <>
      <title>Página não encontrada · REDs</title>
      <EstadoVazio
        titulo="Página não encontrada"
        descricao="Confira o endereço ou volte para a busca."
        acao={
          <Button asChild variant="outline">
            <Link to="/">Buscar recursos</Link>
          </Button>
        }
      />
    </>
  );
}
