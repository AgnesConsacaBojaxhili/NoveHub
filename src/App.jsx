import React from 'react'
import './App.css'
import LandingPage from './Component/LandingPage'
import { Route, Routes } from 'react-router-dom'
import AdminProtal from './Component/Admin/AdminProtal'
import UsersPoratl from './Component/Users/UsersPoratl'
import PageNotFound from './Component/Pages/PageNotFound'

const App = () => {
  return (
    <>
      <Routes>
        <Route element={<LandingPage/>} path='/'/>
        <Route element={<AdminProtal/>} path='/adminportal/*'/>
        <Route element={<UsersPoratl/>} path='/usersportal/*'/>
        <Route element={<PageNotFound/>} path='*'/>
      </Routes>
    </>
  )
}

export default App
