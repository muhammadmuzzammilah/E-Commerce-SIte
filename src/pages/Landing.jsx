
import React from 'react'
import { useNavigate } from 'react-router-dom'
import './Landing.css'

function Landing() {
  const navigate = useNavigate()
  return (
    <div style={{textAlign:'center', padding:'50px', backgroundImage:'url(/src/assets/bg.jpg)', backgroundSize:'cover', height:'100vh'}}>
      <h1>Houseplant Haven</h1>
      <p>Your one-stop shop for beautiful houseplants!</p>
      <button onClick={() => navigate('/products')}>Get Started</button>
    </div>
  )
}

export default Landing
