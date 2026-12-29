const CHAVE = 'reds.token';

export const obterToken = () => localStorage.getItem(CHAVE);

export const salvarToken = (token: string) =>
  localStorage.setItem(CHAVE, token);

/**
 * Remove o token e recarrega a aplicação no destino. O recarregamento descarta
 * todo o cache de consultas, sem deixar dados da conta anterior em memória.
 */
export function encerrarSessao(destino: string) {
  localStorage.removeItem(CHAVE);
  window.location.assign(destino);
}
