import { expect, test } from '@playwright/test'

test('login is readable and fits the viewport', async ({ page }) => {
  const pageErrors: string[] = []
  page.on('pageerror', (error) => pageErrors.push(error.message))

  await page.goto('/')

  await expect(page.getByRole('heading', { name: 'Iniciar Sesión - Dise-os-wm' })).toBeVisible()
  await expect(page.getByLabel('Correo Electrónico')).toBeVisible()
  await expect(page.getByLabel('Contraseña')).toBeVisible()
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

  const heading = page.getByRole('heading', { name: 'Iniciar Sesión - Dise-os-wm' })
  const email = page.getByLabel('Correo Electrónico')
  const password = page.getByLabel('Contraseña')

  await expect(heading).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(email).toBeFocused()
  await expect(email).toHaveAttribute('autocomplete', 'username')
  await expect(password).toHaveAttribute('autocomplete', 'current-password')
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
  await page.getByLabel('Correo Electrónico').fill('persona@example.com')
  await page.getByLabel('Contraseña').fill('incorrecta')
  await page.getByRole('button', { name: 'Ingresar' }).click()

  await expect(page.getByRole('alert')).toHaveText('Correo o contraseña incorrectos.')
  await expect(page.getByText('INVALID_LOGIN_CREDENTIALS')).toHaveCount(0)
})