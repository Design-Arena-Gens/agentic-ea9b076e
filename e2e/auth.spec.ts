import { test, expect } from '@playwright/test';

test.describe('Authentication', () => {
  test('should display login page', async ({ page }) => {
    await page.goto('/login');
    await expect(page.locator('h1')).toContainText('COSMOS');
    await expect(page.locator('h2')).toContainText('Entrar');
  });

  test('should show validation errors on empty submit', async ({ page }) => {
    await page.goto('/login');
    await page.click('button[type="submit"]');
    await expect(page.locator('text=Usuário é obrigatório')).toBeVisible();
  });

  test('should toggle between login and signup', async ({ page }) => {
    await page.goto('/login');
    await page.click('text=Não tem uma conta? Cadastre-se');
    await expect(page.locator('h2')).toContainText('Cadastrar');
  });
});
