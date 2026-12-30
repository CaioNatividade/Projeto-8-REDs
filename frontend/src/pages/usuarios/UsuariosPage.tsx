import { Carregando } from '@/components/shared/Carregando';
import { EstadoErro } from '@/components/shared/EstadoErro';
import { useUsuarios } from '@/hooks/queries/usuario/useUsuarios';
import { mensagemDeErro } from '@/lib/erros';
import { LinhaUsuario } from './LinhaUsuario';

export function UsuariosPage() {
  const { data, error, isPending, isError, refetch } = useUsuarios();

  return (
    <>
      <title>Usuários · REDs</title>
      <h1 className="text-2xl font-semibold">Usuários</h1>
      <p className="mt-1 mb-4 text-muted-foreground">
        Defina o que cada pessoa pode fazer na plataforma.
      </p>
      {isPending && <Carregando />}
      {isError && (
        <EstadoErro
          mensagem={mensagemDeErro(
            error,
            'Não foi possível carregar os usuários.',
          )}
          aoTentarNovamente={() => void refetch()}
        />
      )}
      {data && (
        <ul className="divide-y border-y">
          {data.map((usuario) => (
            <LinhaUsuario key={usuario.id} usuario={usuario} />
          ))}
        </ul>
      )}
    </>
  );
}
