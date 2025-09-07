import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './Login'
import Dashboard from './Dashboard'
import Home from './Home'
import Product from './Product'
import Addproducts from './Addproducts'

function App() {

  return (
    <>
         <BrowserRouter>
          <Routes>
      <Route path="/" element={<Login/>}></Route>
      <Route path="/user" element={<Dashboard />}>
        <Route path="home" element={<Home/>}></Route>
        <Route path="product" element={<Product/>}></Route>
        <Route path="addproducts" element={<Addproducts/>}></Route>
      </Route>
     
          </Routes>
         </BrowserRouter>
    </>
  )
}

export default App
