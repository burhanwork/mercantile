import { describe, expect, test } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

describe('Mercantile shopping flow', () => {
  test('category chips filter the product grid', async () => {
    const user = userEvent.setup()
    render(<App />)

    // "New in" shows everything.
    expect(screen.getByRole('button', { name: 'View Wool Overcoat' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'View Cashmere Wrap' })).toBeInTheDocument()

    await user.click(screen.getByRole('tab', { name: 'Women' }))

    // Menswear drops out, womenswear stays.
    expect(screen.queryByRole('button', { name: 'View Wool Overcoat' })).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'View Cashmere Wrap' })).toBeInTheDocument()
  })

  test('opening a product, picking a size and adding to bag updates checkout totals', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: 'View Suede Loafers' }))

    // Detail screen renders with size selectors.
    expect(screen.getByRole('heading', { name: 'Hand-stitched Suede Loafers' })).toBeInTheDocument()

    const sizeNine = screen.getByRole('button', { name: '9' })
    await user.click(sizeNine)
    expect(sizeNine).toHaveAttribute('aria-pressed', 'true')

    await user.click(screen.getByRole('button', { name: /Add to bag/ }))

    // Checkout now reflects the two seeded items plus the loafers (23,490 + 12,900).
    const total = screen.getByText('Total').closest('.sumrow')
    expect(total).not.toBeNull()
    expect(within(total as HTMLElement).getByText('Rs 36,390')).toBeInTheDocument()
  })

  test('removing an item recalculates the total', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: 'Open bag' }))

    // Two seeded items total 23,490.
    let total = screen.getByText('Total').closest('.sumrow') as HTMLElement
    expect(within(total).getByText('Rs 23,490')).toBeInTheDocument()

    await user.click(screen.getAllByRole('button', { name: 'Remove' })[0])

    // Removing the 18,500 overcoat leaves the 4,990 shirt.
    total = screen.getByText('Total').closest('.sumrow') as HTMLElement
    expect(within(total).getByText('Rs 4,990')).toBeInTheDocument()
  })
})
