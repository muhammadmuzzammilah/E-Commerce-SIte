
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { increase, decrease, removeItem } from '../redux/cartSlice'
import { useNavigate } from 'react-router-dom'

function Cart() {
  const dispatch = useDispatch()
  const cartItems = useSelector(state => state.cart.items)
  const navigate = useNavigate()
  const totalItems = cartItems.reduce((acc, i)=> acc+i.quantity,0)
  const totalPrice = cartItems.reduce((acc,i)=> acc+i.quantity*i.price,0)
  return (
    <div style={{padding:'20px'}}>
      <h2>Shopping Cart</h2>
      <p>Total Items: {totalItems}</p>
      <p>Total Price: ${totalPrice}</p>
      {cartItems.map(item => (
        <div key={item.id} style={{display:'flex', alignItems:'center', gap:'10px', borderBottom:'1px solid #ccc', margin:'10px 0'}}>
          <img src={item.img} alt={item.name} style={{width:'50px'}}/>
          <span>{item.name}</span>
          <span>${item.price}</span>
          <button onClick={()=>dispatch(increase(item.id))}>+</button>
          <span>{item.quantity}</span>
          <button onClick={()=>dispatch(decrease(item.id))}>-</button>
          <button onClick={()=>dispatch(removeItem(item.id))}>Delete</button>
        </div>
      ))}
      <button onClick={()=>alert('Coming Soon')}>Checkout</button>
      <button onClick={()=>navigate('/products')}>Continue Shopping</button>
    </div>
  )
}

export default Cart
