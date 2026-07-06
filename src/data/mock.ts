export type Category = 'New in' | 'Men' | 'Women' | 'Accessories'

export const CATEGORIES: Category[] = ['New in', 'Men', 'Women', 'Accessories']

export type ColorOption = {
  name: string
  hex: string
}

export type Product = {
  id: string
  name: string
  detailName: string
  subtitle: string
  price: number
  rating: number
  reviews: number
  emoji: string
  swatch: 'a' | 'b' | 'c' | 'd'
  category: Exclude<Category, 'New in'>
  sizes: string[]
  colors: ColorOption[]
}

export const PRODUCTS: Product[] = [
  {
    id: 'wool-overcoat',
    name: 'Wool Overcoat',
    detailName: 'Camel Wool Overcoat',
    subtitle: 'Mercantile Atelier',
    price: 18500,
    rating: 4.9,
    reviews: 212,
    emoji: '🧥',
    swatch: 'a',
    category: 'Men',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Camel', hex: '#C4A176' },
      { name: 'Charcoal', hex: '#3B3A38' },
      { name: 'Sage', hex: '#7A8471' },
    ],
  },
  {
    id: 'linen-shirt',
    name: 'Linen Shirt',
    detailName: 'Washed Linen Shirt',
    subtitle: 'Mercantile Atelier',
    price: 4990,
    rating: 4.7,
    reviews: 148,
    emoji: '👔',
    swatch: 'b',
    category: 'Men',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Ivory', hex: '#EDE6D8' },
      { name: 'Sky', hex: '#AAC2D6' },
      { name: 'Olive', hex: '#7A8471' },
    ],
  },
  {
    id: 'suede-loafers',
    name: 'Suede Loafers',
    detailName: 'Hand-stitched Suede Loafers',
    subtitle: 'Mercantile Atelier',
    price: 12900,
    rating: 4.8,
    reviews: 96,
    emoji: '👞',
    swatch: 'c',
    category: 'Men',
    sizes: ['7', '8', '9', '10'],
    colors: [
      { name: 'Tan', hex: '#C08A5A' },
      { name: 'Espresso', hex: '#4A362A' },
    ],
  },
  {
    id: 'canvas-tote',
    name: 'Canvas Tote',
    detailName: 'Waxed Canvas Tote',
    subtitle: 'Mercantile Atelier',
    price: 3450,
    rating: 4.6,
    reviews: 74,
    emoji: '👜',
    swatch: 'd',
    category: 'Accessories',
    sizes: ['One size'],
    colors: [
      { name: 'Sand', hex: '#D9C3A3' },
      { name: 'Slate', hex: '#5B6470' },
    ],
  },
  {
    id: 'cashmere-wrap',
    name: 'Cashmere Wrap',
    detailName: 'Ribbed Cashmere Wrap',
    subtitle: 'Mercantile Atelier',
    price: 8900,
    rating: 4.8,
    reviews: 130,
    emoji: '🧣',
    swatch: 'c',
    category: 'Women',
    sizes: ['One size'],
    colors: [
      { name: 'Rose', hex: '#D8B4AE' },
      { name: 'Fog', hex: '#C7CBD1' },
      { name: 'Camel', hex: '#C4A176' },
    ],
  },
  {
    id: 'pleated-skirt',
    name: 'Pleated Skirt',
    detailName: 'Midi Pleated Skirt',
    subtitle: 'Mercantile Atelier',
    price: 6500,
    rating: 4.7,
    reviews: 88,
    emoji: '👗',
    swatch: 'b',
    category: 'Women',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Moss', hex: '#7A8471' },
      { name: 'Ink', hex: '#3B3A38' },
    ],
  },
]

export type CartItem = {
  key: string
  productId: string
  name: string
  emoji: string
  swatch: 'a' | 'b' | 'c' | 'd'
  size: string
  color: string
  price: number
}

export const INITIAL_CART: CartItem[] = [
  {
    key: 'wool-overcoat-M-Camel',
    productId: 'wool-overcoat',
    name: 'Camel Wool Overcoat',
    emoji: '🧥',
    swatch: 'a',
    size: 'M',
    color: 'Camel',
    price: 18500,
  },
  {
    key: 'linen-shirt-M-Ivory',
    productId: 'linen-shirt',
    name: 'Washed Linen Shirt',
    emoji: '👔',
    swatch: 'b',
    size: 'M',
    color: 'Ivory',
    price: 4990,
  },
]

export function findProduct(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id)
}

export function formatPrice(value: number): string {
  return `Rs ${value.toLocaleString('en-US')}`
}
