import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render } from '@testing-library/react'
import { screen } from '@testing-library/dom'
import userEvent from '@testing-library/user-event'
import Login from '../components/Login'

const signInWithEmailAndPassword = vi.fn()

vi.mock('firebase/app', () => ({
  FirebaseError: class FirebaseError extends Error {
    code: string
    constructor(code: string, message: string) {
      super(message)
      this.code = code
    }
  },
}))

vi.mock('firebase/auth', () => ({
  signInWithEmailAndPassword: (...args: unknown[]) => signInWithEmailAndPassword(...args),
}))

vi.mock('../firebaseConfig', () => ({ auth: {} }))

describe('Login', () => {
  beforeEach(() => {
    signInWithEmailAndPassword.mockReset()
  })

  it('requires email and password and submits them', async () => {
    signInWithEmailAndPassword.mockResolvedValue({ user: { uid: 'test' } })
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

    expect(signInWithEmailAndPassword).toHaveBeenCalledWith({}, 'persona@example.com', 'segura')
    expect(onLoginSuccess).toHaveBeenCalledOnce()
  })

  it('shows a friendly credential error without exposing Firebase details', async () => {
    const FirebaseError = (await import('firebase/app')).FirebaseError as unknown as new (
      code: string,
      message: string,
    ) => Error
    signInWithEmailAndPassword.mockRejectedValue(new FirebaseError(
      'auth/invalid-credential',
      'INTERNAL_TEST_DETAILS',
    ))
    const user = userEvent.setup()

    render(<Login onLoginSuccess={vi.fn()} />)
    await user.type(screen.getByLabelText(/correo electrónico/i), 'persona@example.com')
    await user.type(screen.getByLabelText(/contraseña/i), 'incorrecta')
    await user.click(screen.getByRole('button', { name: 'Ingresar' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('Correo o contraseña incorrectos.')
    expect(screen.queryByText(/INTERNAL_TEST_DETAILS/i)).not.toBeInTheDocument()
  })
})
