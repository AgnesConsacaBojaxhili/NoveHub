import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from '../Pages/Home'
import Products from '../Pages/Products'
import NavBar from '../NavBar'
import ViewMore from '../Pages/ViewMore'
import AddProduct from '../Pages/AddProduct'
import UserRegistationForm from './UserRegistationForm'
import RegisteredUsers from './RegisteredUser'

const AdminProtal = () => {
  return (
    <>
      <NavBar />
      <Routes>
        <Route element={<Home />} path='/' />
        <Route element={<Products />} path='/products' />
        <Route element={<ViewMore />} path='/viewmore/:id' />
        {/* what does colon do? */}
        <Route element={<AddProduct />} path='/addproduct' />
        <Route element={<UserRegistationForm />} path='/userregistationform' />
        <Route element={<RegisteredUsers />} path='/registeredusers' />

        {/* <Route element={<PageNotFound/>} path='*'/> */}
      </Routes>
    </>
  )
}

export default AdminProtal
