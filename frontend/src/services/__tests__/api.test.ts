import { http, HttpResponse } from 'msw';
import { encerrarSessao, salvarToken } from '@/lib/token';
import { API, servidor } from '@/test/servidor';
import { api } from '../api';

vi.mock('@/lib/token', async (original) => ({
  ...(await original<typeof import('@/lib/token')>()),
  encerrarSessao: vi.fn(),
}));

beforeEach(() => vi.mocked(encerrarSessao).mockClear());

const responder = (status: number) =>
  servidor.use(
    http.get(`${API}/x`, ({ request }) =>
      HttpResponse.json(
        { authorization: request.headers.get('Authorization') },
        { status },
      ),
    ),
  );

it('envia o token quando há sessão', async () => {
  responder(200);
  salvarToken('abc');
  expect((await api.get('/x')).data).toEqual({ authorization: 'Bearer abc' });
});

it('não envia Authorization sem sessão', async () => {
  responder(200);
  expect((await api.get('/x')).data).toEqual({ authorization: null });
});

it('encerra a sessão quando o token é recusado', async () => {
  responder(401);
  salvarToken('vencido');
  await expect(api.get('/x')).rejects.toThrow();
  expect(encerrarSessao).toHaveBeenCalledWith('/entrar?sessao=expirada');
});

it('mantém o visitante na página em um 401 sem token', async () => {
  responder(401);
  await expect(api.get('/x')).rejects.toThrow();
  expect(encerrarSessao).not.toHaveBeenCalled();
});

it('mantém a sessão em um 403', async () => {
  responder(403);
  salvarToken('abc');
  await expect(api.get('/x')).rejects.toThrow();
  expect(encerrarSessao).not.toHaveBeenCalled();
});
