import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { d, offerById } from './content'
import { trackAddToCart } from './tracking'

const CartCtx = createContext(null)

/**
 * Single-product cart: one offer line (+ optional add-on).
 * `selectedOfferId` is shared between the bundle picker, sticky bar and buy buttons.
 */
export function CartProvider({ children }) {
  const [selectedOfferId, setSelectedOfferId] = useState(d.offers.recommendedOfferId)
  const [line, setLine] = useState(null) // { offerId, qty }
  const [addOn, setAddOn] = useState(false)
  const [open, setOpen] = useState(false)

  const add = useCallback(
    (offerId = selectedOfferId, qty = 1) => {
      const offer = offerById(offerId)
      setLine((prev) =>
        prev && prev.offerId === offer.id ? { ...prev, qty: Math.min(prev.qty + qty, 10) } : { offerId: offer.id, qty },
      )
      trackAddToCart(offer, qty)
      setOpen(true)
    },
    [selectedOfferId],
  )

  const value = useMemo(() => {
    const offer = line ? offerById(line.offerId) : null
    const addOnPrice = d.flags.showAddOn && addOn ? d.offers.addOn.price : 0
    const subtotal = offer ? offer.price * line.qty + addOnPrice : 0
    const count = line ? line.qty * offer.qty : 0
    return {
      selectedOfferId,
      setSelectedOfferId,
      line,
      offer,
      subtotal,
      count,
      addOn,
      setAddOn,
      open,
      setOpen,
      add,
      setQty: (q) => setLine((l) => (l ? (q <= 0 ? null : { ...l, qty: Math.min(q, 10) }) : l)),
      remove: () => setLine(null),
    }
  }, [selectedOfferId, line, addOn, open, add])

  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>
}

export const useCart = () => useContext(CartCtx)
