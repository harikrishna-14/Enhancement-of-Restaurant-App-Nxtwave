import {createContext} from 'react'

const CartContext = createContext({
  cartList: [],
  removeCartItem: () => {},
  incrementCartItemQuantity: () => {},
  decrementCartItemQuantity: () => {},
})

export default CartContext
