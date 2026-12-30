import {
  ClipboardCheckIcon,
  SearchIcon,
  ShieldAlertIcon,
  UploadIcon,
  UserIcon,
  UsersIcon,
  type LucideIcon,
} from 'lucide-react';
import { NavLink } from 'react-router';
import { cn } from '@/lib/utils';
import type { PerfilUsuario, Usuario } from '@/types/usuario';

interface ItemNavegacao {
  para: string;
  rotulo: string;
  icone: LucideIcon;
  /** Ausente: visível a qualquer pessoa, mesmo sem login. */
  perfis?: PerfilUsuario[];
}

const ITENS: ItemNavegacao[] = [
  { para: '/', rotulo: 'Buscar', icone: SearchIcon },
  {
    para: '/enviar',
    rotulo: 'Enviar RED',
    icone: UploadIcon,
    perfis: ['DOCENTE', 'CURADOR', 'MODERADOR', 'ADMIN'],
  },
  {
    para: '/curadoria',
    rotulo: 'Curadoria',
    icone: ClipboardCheckIcon,
    perfis: ['CURADOR', 'ADMIN'],
  },
  {
    para: '/moderacao',
    rotulo: 'Moderação',
    icone: ShieldAlertIcon,
    perfis: ['MODERADOR', 'ADMIN'],
  },
  {
    para: '/admin/usuarios',
    rotulo: 'Usuários',
    icone: UsersIcon,
    perfis: ['ADMIN'],
  },
  {
    para: '/perfil',
    rotulo: 'Meu perfil',
    icone: UserIcon,
    perfis: ['DOCENTE', 'CURADOR', 'MODERADOR', 'ADMIN'],
  },
];

interface Props {
  usuario?: Usuario;
  variante: 'topo' | 'rodape';
}

export function Navegacao({ usuario, variante }: Props) {
  const topo = variante === 'topo';
  const itens = ITENS.filter(
    ({ perfis }) => !perfis || (usuario && perfis.includes(usuario.perfil)),
  );

  return (
    <nav
      aria-label="Principal"
      className={
        topo
          ? 'hidden h-full gap-6 md:flex'
          : 'sticky bottom-0 z-10 flex border-t bg-background pb-[env(safe-area-inset-bottom)] md:hidden'
      }
    >
      {itens.map(({ para, rotulo, icone: Icone }) => (
        <NavLink
          key={para}
          to={para}
          className={({ isActive }) =>
            cn(
              'flex items-center text-sm text-muted-foreground hover:text-foreground',
              topo
                ? 'border-b-2 border-transparent'
                : 'min-h-14 flex-1 flex-col justify-center gap-1 text-xs',
              isActive && 'border-primary font-medium text-primary',
            )
          }
        >
          {!topo && <Icone className="size-5" aria-hidden />}
          {rotulo}
        </NavLink>
      ))}
    </nav>
  );
}
