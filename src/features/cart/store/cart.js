import { create } from 'zustand'
import { cartService } from '../services/api.js'
import { toast } from 'react-toastify'

export const useCartStore = create((set, get) => ({
  cartItems: [],
  isLoading: false,

  // ======================
  // Fetch cart
  // ======================
fetchCart: async () => {
  set({ isLoading: true })
  try {
    const response = await cartService.getAll()
    set({ cartItems: response.data || [] }) // ✅ هنا الحل
  } catch (error) {
    console.error(error)
    set({ cartItems: [] })
  } finally {
    set({ isLoading: false })
  }
},


  // ======================
  // Add to cart
  // ======================
  addToCart: async (productId, quantity = 1) => {
    try {
      await cartService.addToCart({
        product_id: productId,
        quantity
      })
      toast.success('Product added to cart successfully!')
      await get().fetchCart()
    } catch (error) {
      console.error(error)
    }
  },

  // ======================
  // Update quantity
  // ======================
  updateCart: async (cartId, quantity) => {
    if (quantity < 1) return
    try {
      await cartService.updateCart(cartId, { quantity })
      toast.success('Cart updated successfully!')
      await get().fetchCart()
    } catch (error) {
      console.error(error)
    }
  },

  // ======================
  // Delete item
  // ======================
  deleteFromCart: async (cartId) => {
    try {
      await cartService.deleteFromCart(cartId)
      toast.success('Product removed from cart successfully!')
      set({
        cartItems: get().cartItems.filter(item => item.id !== cartId)
      })
    } catch (error) {
      console.error(error)
    }
  },

  // ======================
  // Selectors
  // ======================
  totalPrice: () =>
    get().cartItems.reduce((sum, item) => {
      const price =
        item.total_price ||
        (item.product?.price * item.quantity) ||
        0
      return sum + price
    }, 0),

    getCartItemByProductId: (productId) => {
    return get().cartItems.find(
      item => item.product?.id === productId
    )
    }

    
}))
