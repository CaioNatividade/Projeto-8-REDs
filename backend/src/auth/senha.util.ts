import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';

export function gerarHashSenha(senha: string): string {
  const salt = randomBytes(16).toString('hex');
  const hash = scryptSync(senha, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

export function verificarSenha(senha: string, hashArmazenado: string): boolean {
  const [salt, hashOriginal] = hashArmazenado.split(':');
  if (!salt || !hashOriginal) {
    return false;
  }

  const hashCalculado = scryptSync(senha, salt, 64);
  const bufferOriginal = Buffer.from(hashOriginal, 'hex');

  if (hashCalculado.length !== bufferOriginal.length) {
    return false;
  }

  return timingSafeEqual(hashCalculado, bufferOriginal);
}
