import { cadastroSchema, loginSchema } from '../auth.schema';

const cadastro = {
  nome: 'Tânia Mota',
  email: 'tania@escola.edu.br',
  senha: '12345678',
};

describe('cadastroSchema', () => {
  it('aceita dados válidos e remove espaços das pontas', () => {
    expect(
      cadastroSchema.parse({
        ...cadastro,
        nome: ' Tânia Mota ',
        email: ' tania@escola.edu.br ',
      }),
    ).toEqual(cadastro);
  });

  it.each([
    ['nome', '   ', 'Informe o nome completo.'],
    ['email', '', 'Informe o e-mail.'],
    ['email', 'tania@', 'Informe um e-mail válido.'],
    ['senha', '1234567', 'A senha precisa ter pelo menos 8 caracteres.'],
  ])('recusa %s igual a "%s"', (campo, valor, mensagem) => {
    const { error } = cadastroSchema.safeParse({ ...cadastro, [campo]: valor });
    expect(error?.issues.map((i) => [i.path[0], i.message])).toEqual([
      [campo, mensagem],
    ]);
  });
});

it('loginSchema não exige tamanho mínimo de senha', () => {
  const dto = { email: 'tania@escola.edu.br', senha: 'abc' };
  expect(loginSchema.parse(dto)).toEqual(dto);
});
