import { Navigate, Outlet, useLocation } from 'react-router';
import { Carregando } from '@/components/shared/Carregando';
import { EstadoErro } from '@/components/shared/EstadoErro';
import { EstadoVazio } from '@/components/shared/EstadoVazio';
import { useUsuarioAtual } from '@/hooks/queries/auth/useUsuarioAtual';
import type { PerfilUsuario } from '@/types/usuario';

interface Props {
  /** Sem perfis, basta estar autenticado. */
  perfis?: PerfilUsuario[];
}

export function RotaProtegida({ perfis }: Props) {
  const { pathname, search } = useLocation();
  const { data: usuario, isLoading, isError, refetch } = useUsuarioAtual();

  if (isLoading) return <Carregando />;
  if (!usuario && isError) {
    return (
      <EstadoErro
        mensagem="Não foi possível confirmar o seu acesso."
        aoTentarNovamente={() => void refetch()}
      />
    );
  }
  if (!usuario) {
    return <Navigate to="/entrar" replace state={{ de: pathname + search }} />;
  }
  if (perfis && !perfis.includes(usuario.perfil)) {
    return (
      <EstadoVazio
        titulo="Acesso restrito"
        descricao="O seu perfil não tem permissão para abrir esta página."
      />
    );
  }
  return <Outlet />;
}
