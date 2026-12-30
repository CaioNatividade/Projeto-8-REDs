import { createBrowserRouter, type RouteObject } from 'react-router';
import { Carregando } from '@/components/shared/Carregando';
import { RotaProtegida } from './guards/RotaProtegida';
import { RotaVisitante } from './guards/RotaVisitante';
import { LayoutAplicacao } from './layouts/LayoutAplicacao';
import { LayoutAutenticacao } from './layouts/LayoutAutenticacao';
import { CatalogoPage } from '@/pages/catalogo/CatalogoPage';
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
            lazy: async () => ({
              Component: (await import('@/pages/recursos/DetalheRecursoPage'))
                .DetalheRecursoPage,
            }),
          },
          {
            element: <RotaProtegida />,
            children: [
              {
                path: 'enviar',
                lazy: async () => ({
                  Component: (
                    await import('@/pages/recursos/EnviarRecursoPage')
                  ).EnviarRecursoPage,
                }),
              },
              {
                path: 'perfil',
                lazy: async () => ({
                  Component: (await import('@/pages/perfil/PerfilPage'))
                    .PerfilPage,
                }),
              },
            ],
          },
          {
            element: <RotaProtegida perfis={['CURADOR', 'ADMIN']} />,
            children: [
              {
                path: 'curadoria',
                lazy: async () => ({
                  Component: (await import('@/pages/curadoria/CuradoriaPage'))
                    .CuradoriaPage,
                }),
              },
              {
                path: 'curadoria/:id',
                lazy: async () => ({
                  Component: (
                    await import('@/pages/curadoria/AnaliseCuradoriaPage')
                  ).AnaliseCuradoriaPage,
                }),
              },
            ],
          },
          {
            element: <RotaProtegida perfis={['MODERADOR', 'ADMIN']} />,
            children: [
              {
                path: 'moderacao',
                lazy: async () => ({
                  Component: (await import('@/pages/moderacao/ModeracaoPage'))
                    .ModeracaoPage,
                }),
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
