import { randomUUID } from 'node:crypto';
import { expect, type Page } from '@playwright/test';

/** Senha das contas de demonstração criadas por backend/prisma/seed.ts. */
export const SENHA_DEMO = 'Demo@2026';

export async function entrar(page: Page, email: string, senha = SENHA_DEMO) {
  await page.goto('/entrar');
  await page.getByLabel('E-mail').fill(email);
  await page.getByLabel('Senha').fill(senha);
  await page.getByRole('button', { name: 'Entrar' }).click();
}

export async function cadastrar(page: Page) {
  const nome = `Docente ${randomUUID().slice(0, 8)}`;
  const email = `${randomUUID()}@rede.local`;
  await page.goto('/cadastro');
  await page.getByLabel('Nome completo').fill(nome);
  await page.getByLabel('E-mail').fill(email);
  await page.getByLabel('Senha').fill(SENHA_DEMO);
  await page.getByRole('button', { name: 'Criar conta' }).click();
  await expect(page.getByRole('button', { name: 'Sair' })).toBeVisible();
  return { nome, email };
}
