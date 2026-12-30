import { screen, waitFor } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { admin, docente } from '@/test/dados';
import { renderizar } from '@/test/renderizar';
import { API, servidor } from '@/test/servidor';
import { UsuariosPage } from '../UsuariosPage';

const campo = (nome: string) => screen.findByLabelText(`Perfil de ${nome}`);
const salvar = (nome: string) =>
  screen.getByRole('button', { name: `Salvar perfil de ${nome}` });

it('salva o novo perfil e recarrega a lista', async () => {
  let atual = docente;
  servidor.use(
    http.get(`${API}/usuarios`, () => HttpResponse.json([admin, atual])),
    http.patch(`${API}/usuarios/${docente.id}/perfil`, async ({ request }) => {
      atual = { ...docente, ...((await request.json()) as object) };
      return HttpResponse.json(atual);
    }),
  );
  const { usuario } = renderizar(<UsuariosPage />);
  const seletor = await campo(docente.nome);
  expect(salvar(docente.nome)).toBeDisabled();
  await usuario.selectOptions(seletor, 'CURADOR');
  await usuario.click(salvar(docente.nome));
  expect(await screen.findByText(/Gabriel Toledo atualizado/)).toBeVisible();
  await waitFor(() => expect(seletor).toHaveValue('CURADOR'));
  expect(salvar(docente.nome)).toBeDisabled();
});

it('mostra a recusa da API e volta ao perfil anterior', async () => {
  const message = 'Não é possível remover o último administrador.';
  servidor.use(
    http.patch(`${API}/usuarios/${admin.id}/perfil`, () =>
      HttpResponse.json({ message }, { status: 400 }),
    ),
  );
  const { usuario } = renderizar(<UsuariosPage />);
  const seletor = await campo(admin.nome);
  await usuario.selectOptions(seletor, 'DOCENTE');
  await usuario.click(salvar(admin.nome));
  expect(await screen.findByText(message)).toBeVisible();
  expect(seletor).toHaveValue('ADMIN');
});
