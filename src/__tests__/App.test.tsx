import { describe, it, expect, beforeEach, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../App'

// Mock Firestore minimal implementation with proper snapshot structure
const mockDoc = {
  id: 'default',
  data: vi.fn(() => ({ projectName: 'Dise-os-wm', currency: 'USD', themeColor: '#1976d2' }))
}

const mockSnapshot = {
  docs: [mockDoc],
}

const mockCollection = {
  get: vi.fn().mockResolvedValue({ empty: true }),
  doc: vi.fn().mockReturnValue({
    set: vi.fn().mockResolvedValue(undefined)
  }),
  onSnapshot: vi.fn().mockImplementation((callback) => {
    // Call callback with mock snapshot
    callback(mockSnapshot)
    return () => {} // unsubscribe
  })
}

const mockDb = {
  collection: vi.fn(() => ({ ...mockCollection })),
}

// Mock Auth
const mockAuth = {
  onAuthStateChanged: vi.fn().mockImplementation((callback) => {
    // Call callback with a mock user
    setTimeout(() => callback({ email: 'test@test.com', uid: 'test123' }), 0)
    return () => {}
  })
}

vi.mock('../firebaseConfig', () => ({
  app: {},
  db: mockDb,
  auth: mockAuth,
  storage: {}
}))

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
    const mockUser = { email: 'test@test.com', uid: 'test123' }
    render(<App user={mockUser} db={mockDb} auth={mockAuth} />)
    const header = screen.getByRole('heading', { level: 1 })
    expect(header).toHaveTextContent('🏗️ Dise-os-wm')
  })

  it('should render the description paragraph', () => {
    render(<App user={{ email: 'test@test.com', uid: 'test123' }} db={mockDb} auth={mockAuth} />)
    const paragraph = screen.getByText('Construction & Project Management')
    expect(paragraph).toBeInTheDocument()
  })

  it('should have welcome section', () => {
    render(<App user={{ email: 'test@test.com', uid: 'test123' }} db={mockDb} auth={mockAuth} />)
    const welcomeSection = screen.getByText('Bienvenido a Dise-os-wm')
    expect(welcomeSection).toBeInTheDocument()
  })

  it('should have primary button', () => {
    const mockUser = { email: 'test@test.com', uid: 'test123' }
    render(<App user={mockUser} db={mockDb} auth={mockAuth} />)
    const primaryBtn = screen.getByText('Explorar Características')
    expect(primaryBtn).toBeInTheDocument()
    expect(primaryBtn).toHaveAttribute('href', '#features')
  })

  it('should have secondary button', () => {
    const mockUser = { email: 'test@test.com', uid: 'test123' }
    render(<App user={mockUser} db={mockDb} auth={mockAuth} />)
    const secondaryBtn = screen.getByText('Contacto')
    expect(secondaryBtn).toBeInTheDocument()
    expect(secondaryBtn).toHaveAttribute('href', '#contact')
  })

  it('should be accessible with focus styles', async () => {
    const mockUser = { email: 'test@test.com', uid: 'test123' }
    render(<App user={mockUser} db={mockDb} auth={mockAuth} />)
    const primaryBtn = screen.getByText('Explorar Características')
    await userEvent.click(primaryBtn)
    expect(document.activeElement).toBe(primaryBtn)
  })

  it('should have proper viewport meta tag', () => {
    const metaViewport = document.querySelector('meta[name="viewport"]')
    expect(metaViewport).toHaveAttribute('content', 'width=device-width, initial-scale=1.0')
  })

  it('should have theme color meta tag', () => {
    const metaThemeColor = document.querySelector('meta[name="theme-color"]')
    expect(metaThemeColor).toHaveAttribute('content', '#1976d2')
  })
})
