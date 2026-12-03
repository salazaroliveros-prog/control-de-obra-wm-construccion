import { describe, it, expect, beforeEach, vi } from 'vitest'
import { render } from '@testing-library/react'
import { screen } from '@testing-library/dom'
import userEvent from '@testing-library/user-event'
import type { Firestore } from 'firebase/firestore'
import App from '../App'

vi.mock('firebase/firestore', () => ({
  doc: vi.fn(),
  getDoc: vi.fn().mockResolvedValue({ exists: () => true }),
  setDoc: vi.fn(),
}))

const db = {} as Firestore

describe('Dise-os-wm Application - UI Tests', () => {
  beforeEach(() => {
    // Ensure clean DOM state before each test
    document.body.innerHTML = ''
    // Add viewport meta tag for tests
    const metaViewport = document.createElement('meta')
    metaViewport.name = 'viewport'
    metaViewport.content = 'width=device-width, initial-scale=1.0'
    document.head.appendChild(metaViewport)
    // Add theme color meta tag for tests
    const metaThemeColor = document.createElement('meta')
    metaThemeColor.name = 'theme-color'
    metaThemeColor.content = '#1976d2'
    document.head.appendChild(metaThemeColor)
  })

  it('should render the header with correct title', () => {
    render(<App user={null} db={db} />)
    const header = screen.getByRole('heading', { level: 1 })
    expect(header).toHaveTextContent('🏗️ Dise-os-wm')
  })

  it('should render the description paragraph', () => {
    render(<App user={null} db={db} />)
    const paragraph = screen.getByText('Construction & Project Management')
    expect(paragraph).toBeInTheDocument()
  })

  it('should have welcome section', () => {
    render(<App user={null} db={db} />)
    const welcomeSection = screen.getByText('Bienvenido a Dise-os-wm')
    expect(welcomeSection).toBeInTheDocument()
  })

  it('should have primary button', () => {
    render(<App user={null} db={db} />)
    const primaryBtn = screen.getByText('Explorar Características')
    expect(primaryBtn).toBeInTheDocument()
    expect(primaryBtn).toHaveAttribute('href', '#features')
  })

  it('should have secondary button', () => {
    render(<App user={null} db={db} />)
    const secondaryBtn = screen.getByText('Contacto')
    expect(secondaryBtn).toBeInTheDocument()
    expect(secondaryBtn).toHaveAttribute('href', expect.stringMatching(/^mailto:/))
  })

  it('should expose real feature and contact anchors', () => {
    const { container } = render(<App user={null} db={db} />)
    expect(container.querySelector('#features')).toBeInTheDocument()
    expect(container.querySelector('#contact')).toBeInTheDocument()
  })

  it('should be accessible with focus styles', async () => {
    render(<App user={null} db={db} />)
    const primaryBtn = screen.getByText('Explorar Características')
    await userEvent.setup().tab()
    expect(primaryBtn).toHaveFocus()
  })
})
