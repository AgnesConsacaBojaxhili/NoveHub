import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const UsersLogin = () => {
  let navigate =useNavigate()
  let [usersData,setUsersData]=useState([])
    let fetchApi= async()=>{
        try {
         let res= await axios.get(`http://localhost:4000/users`)
         setUsersData(res.data)
        } catch (error) {
            toast.error(`failed to fetch: ${error}`)
        }

    }
  useEffect(()=>{
        fetchApi()

  },[])
  // console.log(usersData)

  // collect all email address from the users API
  let allUsersEmail=usersData.map(e=>e.email)
  // console.log(allUsersEmail)


  // collect input valuesfrom enduser and update
  let [formData,setFormData] = useState({emailfield:"",passwordfield:""})
  let handleInput=(e)=>{
    let key=e.target.name
    let val=e.target.value
    setFormData({
      ...formData,
      [key]: val
    })
  }
  let handleSubmit=(e)=>{
    e.preventDefault()
    console.log(e)
    let {emailfield,passwordfield}=formData

    let emailIndex=allUsersEmail.indexOf(emailfield)

    let errorBorder=`border: solid 1px red`
    let successBorder=`border: solid 1px green`

    // users login verfication
    if(emailIndex !== -1){
      let userPassword=usersData[emailIndex].pwd
      if(passwordfield === userPassword){
        toast.success("Login Success")
        e.target[1].style.cssText=successBorder
        e.target[0].style.cssText=successBorder
        navigate(`/usersportal`)
      }else{
        e.target[1].style.cssText=errorBorder
        toast.error(`Password is invalid`)
      }
    }else{
      e.target[0].style.cssText=`border: solid 1px red`
      toast.error("This email is not registered")
    }
  }
  return (
    <>
        <div className="user-login">
            <form action="" onSubmit={handleSubmit}>
                <input 
                  type="text" 
                  placeholder='Enter Email address'
                  name="emailfield"
                  value={formData.emailfield}
                  onChange={handleInput}
                  required
                />

                <input 
                  type="password" 
                  placeholder='Enter Password'
                  name="passwordfield"
                  value={formData.passwordfield}
                  onChange={handleInput}
                  required
                />
                <button>User Login</button>
            </form>
        </div>
    </>
  )
}

export default UsersLogin
