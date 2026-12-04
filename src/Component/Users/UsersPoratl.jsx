import React from 'react'
import { Route, Router, Routes } from 'react-router-dom'
import Home from '../Pages/Home'
import Products from '../Pages/Products'
import NavBar from '../NavBar'
import PageNotFound from '../Pages/PageNotFound'
import ViewMore from '../Pages/ViewMore'
import CartItems from '../Pages/CartItems'

const UsersPoratl = () => {
    
  return (
    <>
        <NavBar/>
        <Routes>
            <Route element={<Home/>} path='/'/>
            <Route element={<Products/>} path='/products'/>
            <Route element={<ViewMore/>} path='/viewmore/:id'/>
            <Route element={<CartItems/>} path='/cartitems'/>

            
            <Route element={<PageNotFound/>} path='*'/>
        </Routes>
    </>
  )
}

export default UsersPoratl
