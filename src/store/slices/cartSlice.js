import { createSlice } from '@reduxjs/toolkit'

const getInitialState = () => {
  try {
    const saved = localStorage.getItem('cart')
    return saved ? JSON.parse(saved) : { items: [] }
  } catch {
    return { items: [] }
  }
}

const saveToStorage = (state) => {
  try {
    localStorage.setItem('cart', JSON.stringify(state))
  } catch {}
}

const slice = createSlice({
  name: 'cart',
  initialState: getInitialState(),
  reducers: {
    addToCart(state, action) {
      const existing = state.items.find(i => i.id === action.payload.id)
      if (existing) {
        existing.qty += action.payload.qty || 1
      } else {
        state.items.push({ ...action.payload, qty: action.payload.qty || 1 })
      }
      saveToStorage(state)
    },
    updateQuantity(state, action) {
      const { id, qty } = action.payload
      const item = state.items.find(i => i.id === id)
      if (item) {
        item.qty = qty
        if (qty <= 0) {
          state.items = state.items.filter(i => i.id !== id)
        }
      }
      saveToStorage(state)
    },
    removeFromCart(state, action) {
      state.items = state.items.filter(i => i.id !== action.payload)
      saveToStorage(state)
    },
    clearCart(state) {
      state.items = []
      saveToStorage(state)
    }
  }
})

export const { addToCart, updateQuantity, removeFromCart, clearCart } = slice.actions
export default slice.reducer

