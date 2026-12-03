import { describe, expect, it, vi } from 'vitest'
import { render } from '@testing-library/react'
import { screen } from '@testing-library/dom'
import { MemoryRouter } from 'react-router-dom'
import AppNavigator from '../components/AppNavigator'

const authState = vi.hoisted(() => ({ user: null as unknown }))

vi.mock('firebase/auth', () => ({
  onAuthStateChanged: (_auth: unknown, callback: (user: unknown) => void) => {
    callback(authState.user)
    return vi.fn()
  },
  signOut: vi.fn(),
}))

vi.mock('../firebaseConfig', () => ({ auth: {}, db: {} }))
vi.mock('../components/Login', () => ({
  default: ({ onLoginSuccess }: { onLoginSuccess: () => void }) => (
    <main><h1 id="login-heading">Inicio de sesión</h1><button onClick={onLoginSuccess}>Entrar</button></main>
  ),
}))
vi.mock('../App', () => ({
  default: () => <main><h1 id="route-heading">Panel</h1></main>,
}))

describe('AppNavigator', () => {
  it('renders login when no user is authenticated', async () => {
    authState.user = null
    render(
      <MemoryRouter initialEntries={['/']}>
        <AppNavigator />
      </MemoryRouter>,
    )

    expect(await screen.findByRole('heading', { name: 'Inicio de sesión' })).toBeInTheDocument()
  })

  it('renders accessible navigation and requested routes for an authenticated user', async () => {
    authState.user = { uid: 'test', email: 'persona@example.com' }
    render(
      <MemoryRouter initialEntries={['/projects']}>
        <AppNavigator />
      </MemoryRouter>,
    )

    expect(await screen.findByRole('navigation', { name: 'Navegación principal' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Inicio' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Proyectos' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Cerrar Sesión' })).toBeInTheDocument()
  })
})
