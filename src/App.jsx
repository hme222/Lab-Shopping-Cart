import { useState } from 'react'
import './App.css'
import {Routes, Route} from 'react-router-dom'
import Home from './Components/Home'
import ProductCard from './Components/ProductCard'


function App() {
  


  return (
    <>
      <h1> ~ Time to Shop ~ </h1>
      <Routes> 
      <Route path="/" element={<Home/>} />
      <Route path="products/:id" element={<ProductCard/>} />
      </Routes>
    </>
  )
}

export default App
