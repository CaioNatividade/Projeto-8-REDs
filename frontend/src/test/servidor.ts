import { http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';
import { admin, docente, habilidade, recurso } from './dados';

export const API = 'http://localhost:3000';

/** Respostas padrão; cada teste troca só o que precisa com `servidor.use`. */
export const servidor = setupServer(
  http.get(`${API}/auth/me`, () => HttpResponse.json(docente)),
  http.get(`${API}/recursos`, () => HttpResponse.json([recurso])),
  http.get(`${API}/bncc/habilidades`, () => HttpResponse.json([habilidade])),
  http.get(`${API}/bncc/componentes`, () =>
    HttpResponse.json([habilidade.componente]),
  ),
  http.get(`${API}/bncc/anos`, () =>
    HttpResponse.json(habilidade.anos.map(({ ano }) => ano)),
  ),
  http.get(`${API}/usuarios`, () => HttpResponse.json([admin, docente])),
);
