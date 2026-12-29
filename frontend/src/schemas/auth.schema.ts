import { z } from 'zod';

const email = z
  .string()
  .trim()
  .min(1, 'Informe o e-mail.')
  .pipe(z.email('Informe um e-mail válido.'));

export const loginSchema = z.object({
  email,
  senha: z.string().min(1, 'Informe a senha.'),
});

export const cadastroSchema = z.object({
  nome: z.string().trim().min(1, 'Informe o nome completo.'),
  email,
  senha: z.string().min(8, 'A senha precisa ter pelo menos 8 caracteres.'),
});

export type LoginDto = z.infer<typeof loginSchema>;
export type CadastroDto = z.infer<typeof cadastroSchema>;
