import { isAxiosError } from 'axios';

/** Extrai a mensagem da API ou devolve o texto padrão da tela. */
export function mensagemDeErro(erro: unknown, padrao: string): string {
  if (!isAxiosError<{ message?: unknown }>(erro)) return padrao;
  if (!erro.response) {
    return 'Não foi possível conectar ao servidor. Tente novamente.';
  }
  const mensagem = erro.response.data?.message;
  // Erros 5xx e listas de validação trazem textos técnicos, em inglês.
  return erro.response.status < 500 && typeof mensagem === 'string'
    ? mensagem
    : padrao;
}
