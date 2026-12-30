import { Navigate, Outlet, useLocation } from 'react-router';
import { Carregando } from '@/components/shared/Carregando';
import { useUsuarioAtual } from '@/hooks/queries/auth/useUsuarioAtual';

/** Quem já entrou volta para a página que tentou abrir ou para a busca. */
export function RotaVisitante() {
  const location = useLocation();
  const { data: usuario, isLoading } = useUsuarioAtual();

  if (isLoading) return <Carregando />;
  if (usuario) {
    const de = (location.state as { de?: string } | null)?.de;
    return <Navigate to={de ?? '/'} replace />;
  }
  return <Outlet />;
}
