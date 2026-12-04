import React from 'react'
import { NavLink } from 'react-router-dom'

const AdminNavBar = () => {
  return (
    <>
    <ul>
                    <li>
                        <NavLink to='/adminportal/' end>Home</NavLink>
                    </li>
                    
                    <li>
                        <NavLink to='/adminportal/products'>Products</NavLink>
                    </li>
                    
                    <li>
                        <NavLink to="/adminportal/addproduct">Add Product</NavLink>
                    </li>
                    
                    <li>
                        <NavLink to="/adminportal/userregistationform">User Register</NavLink>
                    </li>
                    
                    {/* <li><NavLink to="/adminportal/register">Register</NavLink></li> */}
                    <li><NavLink to='/'>Logout</NavLink></li>
                </ul>
    </>
  )
}

export default AdminNavBar
