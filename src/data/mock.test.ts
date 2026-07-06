import { describe, expect, test } from 'vitest'
import { PRODUCTS, findProduct, formatPrice } from './mock'

describe('formatPrice', () => {
  test('formats thousands with a grouping separator and Rs prefix', () => {
    expect(formatPrice(18500)).toBe('Rs 18,500')
  })

  test('formats small values without a separator', () => {
    expect(formatPrice(3450)).toBe('Rs 3,450')
  })
})

describe('findProduct', () => {
  test('returns the matching product by id', () => {
    expect(findProduct('linen-shirt')?.name).toBe('Linen Shirt')
  })

  test('returns undefined for an unknown id', () => {
    expect(findProduct('does-not-exist')).toBeUndefined()
  })

  test('every product has at least one size and colour', () => {
    for (const product of PRODUCTS) {
      expect(product.sizes.length).toBeGreaterThan(0)
      expect(product.colors.length).toBeGreaterThan(0)
    }
  })
})
