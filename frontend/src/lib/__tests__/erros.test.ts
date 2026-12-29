import { http, HttpResponse } from 'msw';
import { api } from '@/services/api';
import { API, servidor } from '@/test/servidor';
import { mensagemDeErro } from '../erros';

async function mensagemPara(resposta: () => Response) {
  servidor.use(http.get(`${API}/x`, resposta));
  const erro: unknown = await api.get('/x').catch((e: unknown) => e);
  return mensagemDeErro(erro, 'Padrão.');
}

it('mostra a mensagem da API', async () => {
  expect(
    await mensagemPara(() =>
      HttpResponse.json({ message: 'Já existe.' }, { status: 409 }),
    ),
  ).toBe('Já existe.');
});

it.each([
  ['lista de validação', ['email must be an email'], 400],
  ['erro interno', 'Internal server error', 500],
])('usa o texto padrão para %s', async (_, message, status) => {
  expect(
    await mensagemPara(() => HttpResponse.json({ message }, { status })),
  ).toBe('Padrão.');
});

it('avisa quando não há conexão', async () => {
  expect(await mensagemPara(() => HttpResponse.error())).toMatch(
    /conectar ao servidor/,
  );
});

it('usa o texto padrão para erros que não são da API', () => {
  expect(mensagemDeErro(new Error('x'), 'Padrão.')).toBe('Padrão.');
});
