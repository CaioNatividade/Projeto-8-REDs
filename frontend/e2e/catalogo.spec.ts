import { expect, test } from '@playwright/test';

const TITULO = 'Jogo de Cartas: Egito Antigo';

test('filtra o catálogo por habilidade da BNCC', async ({ page, isMobile }) => {
  await page.goto('/');
  const recurso = page.getByRole('heading', { name: TITULO });
  await expect(recurso).toBeVisible();

  const escolher = async (termo: string, codigo: string) => {
    if (isMobile) await page.getByRole('button', { name: /^Filtros/ }).click();
    await page
      .getByRole('combobox', { name: 'Habilidade da BNCC' })
      .fill(termo);
    await page.getByRole('option', { name: codigo }).click();
    await expect(page).toHaveURL(new RegExp(`habilidade=${codigo}`));
    if (isMobile) {
      await page.getByRole('button', { name: /^Ver / }).click();
      await expect(page.getByRole('dialog')).toHaveCount(0);
    }
  };

  await escolher('EF06HI', 'EF06HI07');
  await expect(recurso).toBeVisible();
  await expect(page.getByRole('link', { name: /Acessar/ })).toHaveAttribute(
    'href',
    /^https:/,
  );

  await escolher('frações', 'EF04MA09');
  await expect(page.getByText(/Nenhum recurso encontrado/)).toBeVisible();
  await page.goBack();
  await expect(recurso).toBeVisible();
});

test('não tem rolagem horizontal', async ({ page }) => {
  for (const rota of ['/', '/entrar', '/cadastro']) {
    await page.goto(rota);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    expect(
      await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      ),
    ).toBe(0);
  }
});
