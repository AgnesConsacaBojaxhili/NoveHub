import React from 'react'
import { useLocation } from 'react-router-dom'
import AdminNavBar from './Admin/AdminNavBar'
import UsersNavBar from './Users/UsersNavBar'

const NavBar = () => {
    // useLocation(): it is hook, which is present of react-router-dom,it is used to targer the location or path of the componentand it returns location object
    // return in the form of object
    let location =useLocation()
    let path=location.pathname
    // console.log(path)
    let bool=path.startsWith("/adminportal")
  return (
    <>
        <div className="navbar">
            <div className="logo">
                <img src="/images/novahub_logo.png" alt="" />
            </div>
            <div className="links">
                {bool?
                <AdminNavBar/>
                :
                <UsersNavBar/>
                }
            </div>
        </div>
    </>
  )
}

export default NavBar
