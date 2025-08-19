
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addItem } from '../redux/cartSlice'

const plants = [
  {id:1, name:'Fiddle Leaf Fig', price:30, category:'Indoor', img:'/src/assets/plant1.jpg'},
  {id:2, name:'Snake Plant', price:20, category:'Indoor', img:'/src/assets/plant2.jpg'},
  {id:3, name:'Peace Lily', price:25, category:'Flowering', img:'/src/assets/plant3.jpg'},
  {id:4, name:'Aloe Vera', price:15, category:'Succulent', img:'/src/assets/plant4.jpg'},
  {id:5, name:'Spider Plant', price:18, category:'Indoor', img:'/src/assets/plant5.jpg'},
  {id:6, name:'Jade Plant', price:22, category:'Succulent', img:'/src/assets/plant6.jpg'},
]

function ProductList() {
  const dispatch = useDispatch()
  const cartItems = useSelector(state => state.cart.items)
  const handleAdd = (plant) => {
    dispatch(addItem(plant))
  }
  const isAdded = (id) => cartItems.find(i => i.id===id)
  return (
    <div style={{display:'flex', flexWrap:'wrap', gap:'20px', padding:'20px'}}>
      {plants.map(p => (
        <div key={p.id} style={{border:'1px solid #ccc', padding:'10px', width:'200px'}}>
          <img src={p.img} alt={p.name} style={{width:'100%'}}/>
          <h4>{p.name}</h4>
          <p>${p.price}</p>
          <button onClick={()=>handleAdd(p)} disabled={isAdded(p.id)}>Add to Cart</button>
        </div>
      ))}
    </div>
  )
}

export default ProductList
