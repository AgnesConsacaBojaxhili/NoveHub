import React, { useState } from 'react'
import AdminLogin from './Admin/AdminLogin'
import UsersLogin from './Users/UsersLogin'
import { Link } from 'react-router-dom'

const LandingPage = () => {
    let[bool,setBool]=useState(true)
    let handle=()=>{
        setBool(!bool)
    }
  return (
    <>
        <div className="langinf-page">
            <div className="container">
                <div className="btnbox" >
                    <button 
                            onClick={handle}
                            className={bool? "": "ryt"}>
                            {bool? "Admin":"User"}
                    </button>
                </div>

                
                <div className="formbox">
                    {bool?<AdminLogin/>:<UsersLogin/>}
                </div>
                {/* <div className="forgot">
                    <Link>Forgotten Password ?</Link>
                </div> */}
            </div>
        </div>
    </>
  )
}

export default LandingPage
