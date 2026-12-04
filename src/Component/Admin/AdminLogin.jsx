import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const AdminLogin = () => {
  let nav = useNavigate()
  let [formData,setFormData]=useState({email:"",password:""})
  let handleInput=(e)=>{
    let key=e.target.name
    let val=e.target.value
    console.log(key,val)
    setFormData({
      ...formData,
      [key]:val
    })
  }
  let handleSubbmit=(e)=>{
    e.preventDefault()
    let{email,password}=formData

    let credintial={
      adminEmail:"admin@gmail.com",
      adminPwd:"Admin123"
    }

    let {adminEmail,adminPwd}=credintial
    let errBorder=`border: solid red, color:red`
    let successBorder=  `border: solid green, color:green`


    
    if(email === adminEmail){
      e.target[0].style.cssText=successBorder
      if(password === adminPwd){
        e.target[0].style.cssText=successBorder
        // console.log("Welcome")
        toast.success("Login Success")
        nav('/adminportal')
      }
      else{
        // console.log("Password is wrong")
        e.target[1].style.cssText=errBorder
        toast.error("Password is Invalid")
      }
    }else{
      // console.log("Ivalid Email")
        e.target[1].style.cssText=errBorder
        toast.error("Email is Invalid")
    }
  }
  return (
    <>
        <div className="admin-login">
            <form action="" onSubmit={handleSubbmit}>
                <input 
                  type="text" 
                  placeholder='Enter Email address'
                  onChange={handleInput}
                  name='email'
                />
                <input 
                  type="password" 
                  placeholder='Enter Password'
                  name='password'
                  onChange={handleInput}
                />
                <button>Admin Login</button>
                
            </form>
        </div>
    </>
  )
}

export default AdminLogin
