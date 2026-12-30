import { screen, waitFor, within } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { MemoryRouter } from 'react-router';
import { recurso } from '@/test/dados';
import { abrir, renderizar } from '@/test/renderizar';
import { API, servidor } from '@/test/servidor';
import { CardRecurso } from '../CardRecurso';

function registrarBuscas() {
  const buscas: string[] = [];
  servidor.use(
    http.get(`${API}/recursos`, ({ request }) => {
      buscas.push(decodeURIComponent(new URL(request.url).search));
      return HttpResponse.json([recurso]);
    }),
  );
  return buscas;
}

const filtros = () =>
  within(screen.getByRole('complementary', { name: 'Filtros' }));

it('aplica os filtros da URL e ignora mídia desconhecida', async () => {
  const buscas = registrarBuscas();
  abrir('/?habilidade=EF06HI07&midia=INVALIDA');
  await screen.findByText('1 resultado');
  expect(buscas).toEqual(['?habilidade=EF06HI07']);
});

it('leva o filtro escolhido para a URL e para a API, e limpa', async () => {
  const buscas = registrarBuscas();
  const { usuario, router } = abrir('/');
  await screen.findByText('1 resultado');
  await usuario.selectOptions(filtros().getByLabelText('Tipo de mídia'), [
    'JOGO',
  ]);
  expect(router.state.location.search).toBe('?midia=JOGO');
  await waitFor(() => expect(buscas.at(-1)).toBe('?midia=JOGO'));
  await usuario.click(
    filtros().getByRole('button', { name: 'Limpar filtros' }),
  );
  expect(router.state.location.search).toBe('');
});

it('sugere habilidades a partir de 2 caracteres e filtra pela escolhida', async () => {
  const termos: (string | null)[] = [];
  servidor.events.on('request:start', ({ request }) => {
    const url = new URL(request.url);
    if (url.pathname === '/bncc/habilidades')
      termos.push(url.searchParams.get('q'));
  });
  const { usuario, router } = abrir('/');
  const campo = await screen.findByLabelText('Habilidade da BNCC');
  await usuario.type(campo, 'E');
  expect(screen.getByText('Digite ao menos 2 caracteres.')).toBeVisible();
  await usuario.type(campo, 'F06');
  await usuario.click(await screen.findByRole('option', { name: /EF06HI07/ }));
  expect(router.state.location.search).toBe('?habilidade=EF06HI07');
  expect(termos).toEqual(['EF06']);
  expect(campo).toHaveValue('EF06HI07');
});

it('escolhe a habilidade pelo teclado', async () => {
  const { usuario, router } = abrir('/');
  await usuario.type(
    await screen.findByLabelText('Habilidade da BNCC'),
    'EF06',
  );
  await screen.findByRole('option', { name: /EF06HI07/ });
  await usuario.keyboard('{Enter}');
  expect(router.state.location.search).toBe('?habilidade=EF06HI07');
});

it('volta à habilidade escolhida ao sair do campo e a remove no "x"', async () => {
  const { usuario, router } = abrir('/?habilidade=EF06HI07');
  const campo = await screen.findByLabelText('Habilidade da BNCC');
  await usuario.click(campo);
  await usuario.keyboard('frações');
  await usuario.tab();
  await usuario.tab();
  expect(campo).toHaveValue('EF06HI07');
  await usuario.click(
    screen.getByRole('button', { name: 'Limpar habilidade' }),
  );
  expect(campo).toHaveValue('');
  expect(router.state.location.search).toBe('');
});

it('explica quando nada foi encontrado', async () => {
  servidor.use(http.get(`${API}/recursos`, () => HttpResponse.json([])));
  abrir('/?ano=4º ano');
  expect(await screen.findByText(/Nenhum recurso encontrado/)).toBeVisible();
  expect(screen.getByRole('button', { name: 'Remover filtros' })).toBeVisible();
});

it('mostra erro com nova tentativa', async () => {
  servidor.use(
    http.get(`${API}/recursos`, () => new HttpResponse(null, { status: 500 })),
  );
  abrir('/');
  expect(
    await screen.findByText('Não foi possível buscar os recursos.'),
  ).toBeVisible();
  expect(
    screen.getByRole('button', { name: 'Tentar novamente' }),
  ).toBeVisible();
});

describe('CardRecurso', () => {
  it('abre o link do recurso', () => {
    renderizar(
      <MemoryRouter>
        <CardRecurso recurso={recurso} />
      </MemoryRouter>,
    );
    expect(
      screen.getByRole('link', { name: /Acessar recurso/ }),
    ).toHaveAttribute('href', 'https://exemplo.edu.br/egito');
    expect(screen.getByText('6º ano · História · Jogo')).toBeVisible();
  });

  it('exibe campo de experiência ou área quando componente é nulo (EI/EM)', () => {
    renderizar(
      <MemoryRouter>
        <CardRecurso
          recurso={{
            ...recurso,
            habilidades: [
              {
                habilidade: {
                  id: 'h-ei',
                  codigo: 'EI01CG01',
                  descricao: 'Movimentar as partes do corpo.',
                  componente: null,
                  campoExperiencia: {
                    id: 'ce1',
                    sigla: 'CG',
                    nome: 'Corpo, gestos e movimentos',
                  },
                  anos: [
                    {
                      ano: {
                        rotulo: 'Bebês (0 a 1a6m)',
                        etapa: 'Educação Infantil',
                      },
                    },
                  ],
                },
              },
            ],
          }}
        />
      </MemoryRouter>,
    );
    expect(
      screen.getByText('Bebês (0 a 1a6m) · Corpo, gestos e movimentos · Jogo'),
    ).toBeVisible();
  });

  it('não abre endereços que não sejam da web', () => {
    renderizar(
      <MemoryRouter>
        <CardRecurso
          recurso={{
            ...recurso,
            material: { ...recurso.material!, urlExterna: 'javascript:alert(1)' },
          }}
        />
      </MemoryRouter>,
    );
    expect(screen.queryByRole('link', { name: /Acessar recurso/ })).toBeNull();
  });
});
