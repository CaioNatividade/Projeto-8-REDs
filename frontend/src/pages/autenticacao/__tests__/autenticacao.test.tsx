import { screen, waitFor } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { obterToken } from '@/lib/token';
import { docente } from '@/test/dados';
import { abrir } from '@/test/renderizar';
import { API, servidor } from '@/test/servidor';

it('valida os campos sem chamar a API', async () => {
  const { usuario } = abrir('/entrar');
  await usuario.click(await screen.findByRole('button', { name: 'Entrar' }));
  expect(await screen.findByText('Informe o e-mail.')).toBeVisible();
  expect(screen.getByLabelText('E-mail')).toHaveAccessibleDescription(
    'Informe o e-mail.',
  );
  expect(screen.getByText('Informe a senha.')).toBeVisible();
});

it('entra e volta para a página que a pessoa tentou abrir', async () => {
  servidor.use(
    http.post(`${API}/auth/login`, () =>
      HttpResponse.json({ accessToken: 'novo', usuario: docente }),
    ),
  );
  const { usuario, router } = abrir('/enviar');
  await usuario.type(await screen.findByLabelText('E-mail'), docente.email);
  await usuario.type(screen.getByLabelText('Senha'), 'Demo@2026');
  await usuario.click(screen.getByRole('button', { name: 'Entrar' }));
  await waitFor(() => expect(router.state.location.pathname).toBe('/enviar'));
  expect(obterToken()).toBe('novo');
});

it('mostra a recusa do login', async () => {
  servidor.use(
    http.post(`${API}/auth/login`, () =>
      HttpResponse.json(
        { message: 'E-mail ou senha inválidos.' },
        { status: 401 },
      ),
    ),
  );
  const { usuario } = abrir('/entrar');
  await usuario.type(await screen.findByLabelText('E-mail'), docente.email);
  await usuario.type(screen.getByLabelText('Senha'), 'errada');
  await usuario.click(screen.getByRole('button', { name: 'Entrar' }));
  expect(await screen.findByText('E-mail ou senha inválidos.')).toBeVisible();
  expect(obterToken()).toBeNull();
});

it('avisa que a sessão expirou', async () => {
  abrir('/entrar?sessao=expirada');
  expect(await screen.findByText(/A sua sessão expirou/)).toBeVisible();
});

it('cadastra enviando só os campos que a API aceita', async () => {
  let corpo: unknown;
  servidor.use(
    http.post(`${API}/auth/cadastro`, async ({ request }) => {
      corpo = await request.json();
      return HttpResponse.json({ accessToken: 'novo', usuario: docente });
    }),
  );
  const { usuario, router } = abrir('/cadastro');
  await usuario.type(
    await screen.findByLabelText('Nome completo'),
    docente.nome,
  );
  await usuario.type(screen.getByLabelText('E-mail'), docente.email);
  await usuario.type(screen.getByLabelText('Senha'), 'Demo@2026');
  await usuario.click(screen.getByRole('button', { name: 'Criar conta' }));
  await waitFor(() => expect(router.state.location.pathname).toBe('/'));
  expect(corpo).toEqual({
    nome: docente.nome,
    email: docente.email,
    senha: 'Demo@2026',
  });
});
