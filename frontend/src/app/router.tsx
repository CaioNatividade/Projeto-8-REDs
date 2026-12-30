import { createBrowserRouter, type RouteObject } from 'react-router';
import { Carregando } from '@/components/shared/Carregando';
import { RotaProtegida } from './guards/RotaProtegida';
import { RotaVisitante } from './guards/RotaVisitante';
import { LayoutAplicacao } from './layouts/LayoutAplicacao';
import { LayoutAutenticacao } from './layouts/LayoutAutenticacao';
import { CatalogoPage } from '@/pages/catalogo/CatalogoPage';
import { EmConstrucaoPage } from '@/pages/EmConstrucaoPage';
import { ErroPage } from '@/pages/ErroPage';
import { NaoEncontradaPage } from '@/pages/NaoEncontradaPage';

export const rotas: RouteObject[] = [
  {
    errorElement: <ErroPage />,
    hydrateFallbackElement: <Carregando />,
    children: [
      {
        element: <RotaVisitante />,
        children: [
          {
            element: <LayoutAutenticacao />,
            children: [
              {
                path: 'entrar',
                lazy: async () => ({
                  Component: (await import('@/pages/autenticacao/EntrarPage'))
                    .EntrarPage,
                }),
              },
              {
                path: 'cadastro',
                lazy: async () => ({
                  Component: (await import('@/pages/autenticacao/CadastroPage'))
                    .CadastroPage,
                }),
              },
            ],
          },
        ],
      },
      {
        element: <LayoutAplicacao />,
        children: [
          { index: true, element: <CatalogoPage /> },
          {
            path: 'recursos/:id',
            element: <EmConstrucaoPage titulo="Detalhe do recurso" />,
          },
          {
            element: <RotaProtegida />,
            children: [
              {
                path: 'enviar',
                element: <EmConstrucaoPage titulo="Enviar RED" />,
              },
              {
                path: 'perfil',
                element: <EmConstrucaoPage titulo="Meu perfil" />,
              },
            ],
          },
          {
            element: <RotaProtegida perfis={['CURADOR']} />,
            children: [
              {
                path: 'curadoria',
                element: <EmConstrucaoPage titulo="Curadoria" />,
              },
              {
                path: 'curadoria/:id',
                element: <EmConstrucaoPage titulo="Análise do recurso" />,
              },
            ],
          },
          {
            element: <RotaProtegida perfis={['MODERADOR']} />,
            children: [
              {
                path: 'moderacao',
                element: <EmConstrucaoPage titulo="Moderação" />,
              },
            ],
          },
          {
            element: <RotaProtegida perfis={['ADMIN']} />,
            children: [
              {
                path: 'admin/usuarios',
                lazy: async () => ({
                  Component: (await import('@/pages/usuarios/UsuariosPage'))
                    .UsuariosPage,
                }),
              },
            ],
          },
          { path: '*', element: <NaoEncontradaPage /> },
        ],
      },
    ],
  },
];

export const router = createBrowserRouter(rotas);
