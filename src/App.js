import {useState} from 'react'

import Home from './components/Home'

import CartContext from './context/CartContext'

import './App.css'

const App = () => {
  const [cartList, setCartList] = useState([])
  const [restaurantName, setRestaurantName] = useState('')

  const removeCartItem = dishId => {
    setCartList(prevState => prevState.filter(item => item.dishId !== dishId))
  }

  const incrementCartItemQuantity = dishDetails => {
    const isExists = cartList.find(each => each.dishId === dishDetails.dishId)
    if (isExists) {
      setCartList(prevState =>
        prevState.map(item =>
          item.dishId === dishDetails.dishId
            ? {...item, quantity: item.quantity + 1}
            : item,
        ),
      )
    } else {
      setCartList(prev => [...prev, {...dishDetails, quantity: 1}])
    }
  }

  const decrementCartItemQuantity = dishId => {
    setCartList(prevState =>
      prevState
        .map(item =>
          item.dishId === dishId
            ? {...item, quantity: item.quantity - 1}
            : item,
        )
        .filter(item => item.quantity > 0),
    )
  }

  return (
    <CartContext.Provider
      value={{
        cartList,
        removeCartItem,
        incrementCartItemQuantity,
        decrementCartItemQuantity,
        restaurantName,
        setRestaurantName,
      }}
    >
      <Home />
    </CartContext.Provider>
  )
}

export default App
