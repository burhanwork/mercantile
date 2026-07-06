import { useMemo, useState } from 'react'
import { StatusBar } from './components/StatusBar'
import { TabBar } from './components/TabBar'
import type { TabKey } from './components/TabBar'
import { HomeScreen } from './screens/HomeScreen'
import { ProductScreen } from './screens/ProductScreen'
import { CheckoutScreen } from './screens/CheckoutScreen'
import { INITIAL_CART, findProduct } from './data/mock'
import type { CartItem, Category, Product } from './data/mock'

type Route =
  | { name: 'home' }
  | { name: 'product'; productId: string }
  | { name: 'checkout' }

function cartKey(product: Product, size: string, color: string): string {
  return `${product.id}-${size}-${color}`
}

export default function App() {
  const [route, setRoute] = useState<Route>({ name: 'home' })
  const [activeTab, setActiveTab] = useState<TabKey>('home')
  const [category, setCategory] = useState<Category>('New in')
  const [cart, setCart] = useState<CartItem[]>(INITIAL_CART)
  const [savedIds, setSavedIds] = useState<string[]>([])

  function toggleSave(id: string) {
    setSavedIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    )
  }

  function openProduct(id: string) {
    setRoute({ name: 'product', productId: id })
  }

  function goHome() {
    setRoute({ name: 'home' })
    setActiveTab('home')
  }

  function openCheckout() {
    setRoute({ name: 'checkout' })
  }

  function addToBag(product: Product, size: string, color: string) {
    const key = cartKey(product, size, color)
    setCart((current) => {
      if (current.some((item) => item.key === key)) {
        return current
      }
      const next: CartItem = {
        key,
        productId: product.id,
        name: product.detailName,
        emoji: product.emoji,
        swatch: product.swatch,
        size,
        color,
        price: product.price,
      }
      return [...current, next]
    })
    setRoute({ name: 'checkout' })
  }

  function removeItem(key: string) {
    setCart((current) => current.filter((item) => item.key !== key))
  }

  function selectTab(tab: TabKey) {
    setActiveTab(tab)
    setRoute({ name: 'home' })
  }

  const activeProduct = useMemo(
    () => (route.name === 'product' ? findProduct(route.productId) : undefined),
    [route],
  )

  return (
    <div className="phone">
      <StatusBar />

      {route.name === 'home' && (
        <HomeScreen
          activeCategory={category}
          savedIds={savedIds}
          cartCount={cart.length}
          onCategoryChange={setCategory}
          onOpenProduct={openProduct}
          onToggleSave={toggleSave}
          onOpenCart={openCheckout}
        />
      )}

      {route.name === 'product' && activeProduct && (
        <ProductScreen
          product={activeProduct}
          saved={savedIds.includes(activeProduct.id)}
          onBack={goHome}
          onToggleSave={toggleSave}
          onAddToBag={addToBag}
        />
      )}

      {route.name === 'product' && !activeProduct && (
        <div className="screen pad">
          <div className="empty">That item is no longer available.</div>
        </div>
      )}

      {route.name === 'checkout' && (
        <CheckoutScreen items={cart} onBack={goHome} onRemoveItem={removeItem} />
      )}

      <TabBar active={activeTab} onSelect={selectTab} />
    </div>
  )
}
