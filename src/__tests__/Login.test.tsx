import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render } from '@testing-library/react'
import { screen } from '@testing-library/dom'
import userEvent from '@testing-library/user-event'
import Login from '../components/Login'

describe('Login', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('creates an internal session with email and password', async () => {
    const onLoginSuccess = vi.fn()
    const user = userEvent.setup()

    render(<Login onLoginSuccess={onLoginSuccess} />)

    const email = screen.getByLabelText(/correo electrónico/i)
    const password = screen.getByLabelText(/contraseña/i)
    expect(email).toBeRequired()
    expect(password).toBeRequired()

    await user.type(email, 'persona@example.com')
    await user.type(password, 'segura')
    await user.click(screen.getByRole('button', { name: 'Ingresar' }))

    expect(onLoginSuccess).toHaveBeenCalledOnce()
    expect(JSON.parse(localStorage.getItem('wm_disenos_internal_session') || '{}').email).toBe('persona@example.com')
  })

  it('rejects a short password with an internal validation message', async () => {
    const user = userEvent.setup()

    render(<Login onLoginSuccess={vi.fn()} />)
    await user.type(screen.getByLabelText(/correo electrónico/i), 'persona@example.com')
    await user.type(screen.getByLabelText(/contraseña/i), '123')
    await user.click(screen.getByRole('button', { name: 'Ingresar' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('al menos 6 caracteres')
  })
})
