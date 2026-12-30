import { expect, test } from '@playwright/test';
import { cadastrar, entrar } from './apoio';

test('entra, continua conectado ao recarregar e sai', async ({ page }) => {
  await entrar(page, 'docente.demo@rede.local');
  const sair = page.getByRole('button', { name: 'Sair' });
  await expect(sair).toBeVisible();
  await page.reload();
  await sair.click();
  await expect(page.getByRole('link', { name: 'Entrar' })).toBeVisible();
  await page.goto('/perfil');
  await expect(page).toHaveURL(/\/entrar$/);
});

test('recusa senha incorreta', async ({ page }) => {
  await entrar(page, 'docente.demo@rede.local', 'senha-errada');
  await expect(page.getByText('E-mail ou senha inválidos.')).toBeVisible();
  await expect(page).toHaveURL(/\/entrar$/);
});

test('cria uma conta e recusa e-mail repetido', async ({ page }) => {
  const { nome, email } = await cadastrar(page);
  await page.getByRole('button', { name: 'Sair' }).click();
  await expect(page.getByRole('link', { name: 'Entrar' })).toBeVisible();
  await page.goto('/cadastro');
  await page.getByLabel('Nome completo').fill(nome);
  await page.getByLabel('E-mail').fill(email);
  await page.getByLabel('Senha').fill('OutraSenha@2026');
  await page.getByRole('button', { name: 'Criar conta' }).click();
  await expect(
    page.getByText('Já existe uma conta com este e-mail.'),
  ).toBeVisible();
});

test('pede novo login quando o token é inválido', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => localStorage.setItem('reds.token', 'invalido'));
  await page.goto('/perfil');
  await expect(page.getByText(/A sua sessão expirou/)).toBeVisible();
  expect(
    await page.evaluate(() => localStorage.getItem('reds.token')),
  ).toBeNull();
});
