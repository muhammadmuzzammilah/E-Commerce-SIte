
import React from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

function Header() {
  const totalItems = useSelector(state=>state.cart.items.reduce((acc,i)=>acc+i.quantity,0))
  return (
    <header style={{display:'flex', justifyContent:'space-between', padding:'10px 20px', background:'#eee'}}>
      <h2>Houseplant Haven</h2>
      <nav>
        <Link to="/products" style={{marginRight:'15px'}}>Products</Link>
        <Link to="/cart">Cart ({totalItems})</Link>
      </nav>
    </header>
  )
}

export default Header
