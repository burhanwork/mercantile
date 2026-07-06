import type { CartItem } from '../data/mock'
import { formatPrice } from '../data/mock'

interface CheckoutScreenProps {
  items: CartItem[]
  onBack: () => void
  onRemoveItem: (key: string) => void
}

const SHIPPING = 0

export function CheckoutScreen({ items, onBack, onRemoveItem }: CheckoutScreenProps) {
  const subtotal = items.reduce((sum, item) => sum + item.price, 0)
  const total = subtotal + SHIPPING
  const itemLabel = `${items.length} item${items.length === 1 ? '' : 's'}`

  return (
    <div className="screen pad">
      <div className="backrow">
        <button type="button" className="backbtn" aria-label="Go back" onClick={onBack}>
          ‹
        </button>
        <h1 style={{ fontSize: 22 }}>Checkout</h1>
        <span className="muted" style={{ marginLeft: 'auto', fontSize: 12 }}>
          {itemLabel}
        </span>
      </div>

      <div style={{ height: 16 }} />

      {items.length === 0 ? (
        <div className="checkout-empty">Your bag is empty. Add something you love.</div>
      ) : (
        items.map((item) => (
          <div className="orditem" key={item.key}>
            <div className={`thumb ${item.swatch}`}>{item.emoji}</div>
            <div className="ord-body">
              <b>{item.name}</b>
              <span>
                Size {item.size} · {item.color}
              </span>
              <br />
              <button
                type="button"
                className="ord-remove"
                onClick={() => onRemoveItem(item.key)}
              >
                Remove
              </button>
            </div>
            <div className="ord-price">{formatPrice(item.price)}</div>
          </div>
        ))
      )}

      <div className="seclbl">DELIVERY ADDRESS</div>
      <div className="addr">
        <div className="pinbox">📍</div>
        <div>
          <b>Hamza Qureshi</b>
          <span>
            14-B Sunset Lane, DHA Phase 6
            <br />
            Karachi 75500
          </span>
        </div>
        <span className="edit">Edit</span>
      </div>

      <div className="seclbl">PAYMENT</div>
      <div className="paycard">
        <div className="visa">VISA</div>
        <div>
          <b>Visa •••• 4821</b>
          <span>Expires 08/28</span>
        </div>
        <span className="chg">Change</span>
      </div>

      <div style={{ height: 18 }} />

      <div className="sumrow">
        <span>Subtotal</span>
        <span>{formatPrice(subtotal)}</span>
      </div>
      <div className="sumrow">
        <span>Shipping</span>
        <span className="free">Free</span>
      </div>
      <div className="sumrow total">
        <span>Total</span>
        <span>{formatPrice(total)}</span>
      </div>

      <button type="button" className="ctac" disabled={items.length === 0}>
        Place order · {formatPrice(total)}
      </button>
    </div>
  )
}
