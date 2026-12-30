import { expect, test } from '@playwright/test';
import { cadastrar, entrar } from './apoio';

test('docente não acessa a administração', async ({ page }) => {
  await cadastrar(page);
  await expect(page.getByRole('link', { name: 'Usuários' })).toBeHidden();
  await page.goto('/admin/usuarios');
  await expect(
    page.getByRole('heading', { name: 'Acesso restrito' }),
  ).toBeVisible();
});

test('admin promove docente a curador', async ({ page }) => {
  const { nome, email } = await cadastrar(page);
  await page.getByRole('button', { name: 'Sair' }).click();
  await expect(page.getByRole('link', { name: 'Entrar' })).toBeVisible();

  await entrar(page, 'admin.demo@rede.local');
  await page.getByRole('link', { name: 'Usuários' }).click();
  await page
    .getByLabel(`Perfil de ${nome}`, { exact: true })
    .selectOption('CURADOR');
  await page.getByRole('button', { name: `Salvar perfil de ${nome}` }).click();
  await expect(page.getByText(`Perfil de ${nome} atualizado.`)).toBeVisible();
  await page.getByRole('button', { name: 'Sair' }).click();
  await expect(page.getByRole('link', { name: 'Entrar' })).toBeVisible();

  await entrar(page, email);
  await page.getByRole('link', { name: 'Curadoria' }).click();
  await expect(page.getByRole('heading', { name: 'Curadoria' })).toBeVisible();
});
