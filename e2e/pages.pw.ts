import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test('login is readable and fits the viewport', async ({ page }) => {
  const pageErrors: string[] = []
  page.on('pageerror', (error) => pageErrors.push(error.message))

  await page.goto('/')

  await expect(page.getByRole('heading', { name: 'Bienvenido de nuevo' })).toBeVisible()
  await expect(page.getByLabel(/Correo electrónico/i)).toBeVisible()
  await expect(page.getByLabel(/Contraseña/i)).toBeVisible()
  await expect(page.getByRole('button', { name: 'Ingresar' })).toBeVisible()

  const viewport = await page.evaluate(() => ({
    clientWidth: document.documentElement.clientWidth,
    scrollWidth: document.documentElement.scrollWidth,
  }))
  expect(viewport.scrollWidth).toBeLessThanOrEqual(viewport.clientWidth)
  expect(pageErrors).toEqual([])
})

test('login form supports keyboard focus and password managers', async ({ page }) => {
  await page.goto('/')

  const heading = page.getByRole('heading', { name: 'Bienvenido de nuevo' })
  const email = page.getByLabel(/Correo electrónico/i)
  const password = page.getByLabel(/Contraseña/i)

  await expect(heading).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(email).toBeFocused()
  await expect(email).toHaveAttribute('autocomplete', 'username')
  await expect(password).toHaveAttribute('autocomplete', 'current-password')
})

test('login has no automatically detectable WCAG A/AA violations', async ({ page }) => {
  await page.goto('/')
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()
  expect(results.violations).toEqual([])
})

test('login presents a friendly message when Firebase rejects credentials', async ({ page }) => {
  await page.route('**/identitytoolkit.googleapis.com/**', (route) => route.fulfill({
    status: 400,
    contentType: 'application/json',
    body: JSON.stringify({
      error: { code: 400, message: 'INVALID_LOGIN_CREDENTIALS' },
    }),
  }))

  await page.goto('/')
  await page.getByLabel(/Correo electrónico/i).fill('persona@example.com')
  await page.getByLabel(/Contraseña/i).fill('incorrecta')
  await page.getByRole('button', { name: 'Ingresar' }).click()

  await expect(page.getByRole('alert')).toHaveText('Correo o contraseña incorrectos.')
  await expect(page.getByText('INVALID_LOGIN_CREDENTIALS')).toHaveCount(0)
})