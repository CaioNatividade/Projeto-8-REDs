import { screen, waitFor } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { salvarToken } from '@/lib/token';
import { admin } from '@/test/dados';
import { abrir } from '@/test/renderizar';
import { API, servidor } from '@/test/servidor';

it('leva o visitante ao login e guarda a página de origem', async () => {
  const { router } = abrir('/enviar?x=1');
  await screen.findByRole('heading', { name: 'Entrar' });
  expect(router.state.location.pathname).toBe('/entrar');
  expect(router.state.location.state).toEqual({ de: '/enviar?x=1' });
});

it('bloqueia quem não tem o perfil exigido', async () => {
  salvarToken('abc');
  abrir('/admin/usuarios');
  expect(
    await screen.findByRole('heading', { name: 'Acesso restrito' }),
  ).toBeVisible();
  expect(screen.queryByRole('link', { name: 'Usuários' })).toBeNull();
});

it('libera quem tem o perfil exigido', async () => {
  servidor.use(http.get(`${API}/auth/me`, () => HttpResponse.json(admin)));
  salvarToken('abc');
  abrir('/admin/usuarios');
  expect(
    await screen.findByRole('heading', { name: 'Usuários' }),
  ).toBeVisible();
});

it('oferece nova tentativa se não conseguir confirmar a sessão', async () => {
  let falhar = true;
  servidor.use(
    http.get(`${API}/auth/me`, () =>
      falhar ? HttpResponse.error() : HttpResponse.json(admin),
    ),
    http.get(`${API}/recursos/meus`, () => HttpResponse.json([])),
  );
  salvarToken('abc');
  const { usuario } = abrir('/perfil');
  const botao = await screen.findByRole('button', { name: 'Tentar novamente' });
  falhar = false;
  await usuario.click(botao);
  expect(
    await screen.findByRole('heading', { name: 'Meu perfil' }),
  ).toBeVisible();
});

it('tira da tela de login quem já entrou', async () => {
  salvarToken('abc');
  const { router } = abrir('/entrar');
  await waitFor(() => expect(router.state.location.pathname).toBe('/'));
});
