import { describe, it, expect, beforeEach, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../App'

describe('Dise-os-wm Application - UI Tests', () => {
  beforeEach(() => {
    // Ensure clean DOM state before each test
    document.body.innerHTML = ''
  })

  it('should render the header with correct title', () => {
    render(<App />)
    const header = screen.getByRole('heading', { level: 1 })
    expect(header).toHaveTextContent('🏗️ Dise-os-wm')
  })

  it('should render the description paragraph', () => {
    render(<App />)
    const paragraph = screen.getByText('Construction & Project Management')
    expect(paragraph).toBeInTheDocument()
  })

  it('should have welcome section', () => {
    render(<App />)
    const welcomeSection = screen.getByText('Bienvenido a Dise-os-wm')
    expect(welcomeSection).toBeInTheDocument()
  })

  it('should have primary button', () => {
    render(<App />)
    const primaryBtn = screen.getByText('Explorar Características')
    expect(primaryBtn).toBeInTheDocument()
    expect(primaryBtn).toHaveAttribute('href', '#features')
  })

  it('should have secondary button', () => {
    render(<App />)
    const secondaryBtn = screen.getByText('Contacto')
    expect(secondaryBtn).toBeInTheDocument()
    expect(secondaryBtn).toHaveAttribute('href', '#contact')
  })

  it('should be accessible with focus styles', async () => {
    render(<App />)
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