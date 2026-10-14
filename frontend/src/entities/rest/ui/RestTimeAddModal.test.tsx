import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import type { RestTimeAddModalProps } from '../model/types'

import RestTimeAddModal from './RestTimeAddModal'

const setup = (overrides: Partial<RestTimeAddModalProps> = {}) => {
  const props: RestTimeAddModalProps = {
    initialTime: '1:30',
    setTime: vi.fn(),
    setIsModalActive: vi.fn(),
    ...overrides,
  }

  render(<RestTimeAddModal {...props} />)

  return props
}

describe('RestTimeAddModal', () => {
  it('renders a labelled dialog with minutes and seconds prefilled from initialTime', () => {
    setup({ initialTime: '1:30' })

    const dialog = screen.getByRole('dialog')
    expect(dialog).toHaveAttribute('aria-modal', 'true')
    expect(dialog).toHaveAccessibleName('Rest Time')
    expect(screen.getByLabelText('Minutes')).toHaveValue('1')
    expect(screen.getByLabelText('Seconds')).toHaveValue('30')
  })

  it('saves a zero-padded time and closes the modal', async () => {
    const user = userEvent.setup()
    const props = setup({ initialTime: '1:30' })

    await user.click(screen.getByRole('button', { name: 'Save' }))

    expect(props.setTime).toHaveBeenCalledWith('01:30')
    expect(props.setIsModalActive).toHaveBeenCalledWith(false)
  })

  it('pads single-digit minutes and seconds', async () => {
    const user = userEvent.setup()
    const props = setup({ initialTime: '0:5' })

    await user.click(screen.getByRole('button', { name: 'Save' }))

    expect(props.setTime).toHaveBeenCalledWith('00:05')
  })

  it('rejects out-of-range values and keeps the modal open', async () => {
    const user = userEvent.setup()
    const props = setup({ initialTime: '1:30' })

    await user.clear(screen.getByLabelText('Minutes'))
    await user.type(screen.getByLabelText('Minutes'), '99')
    await user.click(screen.getByRole('button', { name: 'Save' }))

    expect(props.setTime).not.toHaveBeenCalled()
    expect(props.setIsModalActive).not.toHaveBeenCalled()
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(screen.getByRole('alert')).toHaveTextContent('Значение должно быть от 0 до 59')
  })

  it('rejects non-numeric values', async () => {
    const user = userEvent.setup()
    const props = setup({ initialTime: '1:30' })

    await user.clear(screen.getByLabelText('Minutes'))
    await user.type(screen.getByLabelText('Minutes'), 'ab')
    await user.click(screen.getByRole('button', { name: 'Save' }))

    expect(props.setTime).not.toHaveBeenCalled()
    expect(screen.getByRole('alert')).toHaveTextContent('Только цифры')
  })

  it('marks a touched invalid field but hides the error until the first save attempt', async () => {
    const user = userEvent.setup()
    setup({ initialTime: '1:30' })

    await user.clear(screen.getByLabelText('Minutes'))
    await user.tab()

    expect(screen.getByLabelText('Minutes')).toHaveAttribute('aria-invalid', 'true')
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Save' }))

    expect(screen.getByRole('alert')).toBeInTheDocument()
  })

  it('closes with the close button', async () => {
    const user = userEvent.setup()
    const props = setup()

    await user.click(screen.getByRole('button', { name: 'Close' }))

    expect(props.setIsModalActive).toHaveBeenCalledWith(false)
  })

  it('closes on overlay click but keeps the dialog when its own area is clicked', async () => {
    const user = userEvent.setup()
    const props = setup()

    await user.click(screen.getByRole('dialog'))
    expect(props.setIsModalActive).not.toHaveBeenCalled()

    await user.click(screen.getByRole('presentation'))
    expect(props.setIsModalActive).toHaveBeenCalledWith(false)
  })
})
