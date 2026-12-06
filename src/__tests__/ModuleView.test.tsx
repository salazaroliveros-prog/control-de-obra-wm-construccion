import { beforeEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ModuleView from '../routes/ModuleView'
import { appModules } from '../routes/moduleCatalog'

const projectModule = appModules.find((module) => module.id === 'projects')!

describe('ModuleView local CRUD', () => {
  beforeEach(() => {
    cleanup()
    localStorage.clear()
  })

  it('rejects required fields and progress above 100 percent', async () => {
    const user = userEvent.setup()
    render(<ModuleView module={projectModule} userId="test-user" userLabel="persona@example.com" />)

    await user.click(screen.getByRole('button', { name: 'Crear proyecto' }))
    expect(screen.getByRole('alert')).toHaveTextContent('Completa los campos requeridos')

    await user.type(screen.getByLabelText('Nombre del proyecto'), 'Hospital Central')
    await user.type(screen.getByLabelText('Código'), 'HC-001')
    await user.type(screen.getByLabelText('Cliente'), 'Municipalidad')
    await user.type(screen.getByLabelText('Ubicación'), 'Zona 1')
    await user.type(screen.getByLabelText('Presupuesto (GTQ)'), '250000')
    await user.type(screen.getByLabelText('Avance (%)'), '101')
    await user.click(screen.getByRole('button', { name: 'Crear proyecto' }))

    expect(screen.getByRole('alert')).toHaveTextContent('avance máximo es 100%')
  }, 15000)

  it('creates, searches, edits and deletes a project record', async () => {
    const user = userEvent.setup()
    render(<ModuleView module={projectModule} userId="test-user" userLabel="persona@example.com" />)

    await user.type(screen.getByLabelText('Nombre del proyecto'), 'Hospital Central')
    await user.type(screen.getByLabelText('Código'), 'HC-001')
    await user.type(screen.getByLabelText('Cliente'), 'Municipalidad')
    await user.type(screen.getByLabelText('Ubicación'), 'Zona 1')
    await user.type(screen.getByLabelText('Presupuesto (GTQ)'), '250000')
    await user.type(screen.getByLabelText('Avance (%)'), '35')
    await user.click(screen.getByRole('button', { name: 'Crear proyecto' }))

    expect(await screen.findByRole('heading', { name: 'Hospital Central' })).toBeInTheDocument()

    await user.type(screen.getByRole('searchbox', { name: 'Buscar registros' }), 'Hospital')
    expect(screen.getByRole('heading', { name: 'Hospital Central' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Editar' }))
    const nameInput = screen.getByLabelText('Nombre del proyecto')
    await user.clear(nameInput)
    await user.type(nameInput, 'Hospital Centro')
    await user.click(screen.getByRole('button', { name: 'Guardar cambios' }))

    expect(await screen.findByRole('heading', { name: 'Hospital Centro' })).toBeInTheDocument()

    vi.spyOn(window, 'confirm').mockReturnValue(true)
    await user.click(screen.getByRole('button', { name: 'Eliminar' }))

    expect(screen.queryByRole('heading', { name: 'Hospital Centro' })).not.toBeInTheDocument()
  }, 15000)
})
