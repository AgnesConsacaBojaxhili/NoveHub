import axios from 'axios';
import React, { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const UserRegistationForm = () => {
    // API fetching of useres
    let nav=useNavigate()
    let [usersData,setUsersData] = useState([])
    let errMex=useRef()
    let error=useRef()
    let fetchApi=async()=>{
        let ussersApi=await axios.get(`http://localhost:4000/users`)
        setUsersData(ussersApi.data)
    }
    useEffect(()=>{
        fetchApi()
    },[])
    // console.log(usersData)

    let allUsersEmail=usersData.map(e=> e.email)
    // console.log(allUsersEmail)

    // includes(): method return boolean value true or false if the value is present in the array or not


    let [users,setUsers] = useState({
        id:"",
        username:"",
        contact:"",
        email:"",
        pwd:"",
        dob:"",
        address:""
    })
    let handleInput=(e)=>{
        let key=e.target.name;
        let value=e.target.value;
        // console.log(key,value)

        setUsers({
            ...users,
            [key]:value
        })
    }
    let handleSubmit=async(e)=>{
        e.preventDefault()
        // console.log(users)

        // console.log(users.email)
        // this logis is used in programming layer(server side) to check the email is already present in the database or not

        // inside if block don't write try catch block
        // write if inside try chatch catch block

        try {
            let emailInput=users.email
            let bool=allUsersEmail.includes(emailInput)
            if(bool){
                let err=`Email is already existing`
                toast.error(err)
                errMex.current.innerText=err
                // error.current.style.border="3px solid red"
                e.target[2].style.border="2px solid red"
            }else{
                toast.success("Welcome")
                errMex.current.innerText=""
                e.target[2].style.border="none"
                // used to check is the new email is already is existing or not in the database(app.json)
                await axios.post("http://localhost:4000/users",users)
                toast.success("User is register")
                setUsers({
                    id:"",
                    username:"",
                    contact:"",
                    email:"",
                    pwd:"",
                    dob:"",
                    address:""
                })
                navigate(`/adminportal/usersdetails`)
            }
        } catch (error) {
            toast.error(`users is not register: ${error}`)
        }



        // try{
        //     
        // }catch(error){
        //     toast.error(`users is not register ${error}`)
        // }
    }

    

  return (
    <>
       <div className="register">
        <div className="header">
            <h1>User Registration form</h1>
            <button onClick={() => nav('/adminportal/registeredusers')}>Registered Users</button>
        </div>
        <div className="registeration-form">
            <form action="" onSubmit={handleSubmit}>
                <label>
                    User Name:
                    <input 
                    type="text" 
                    placeholder='Enter User Name'
                    onChange={handleInput}
                    name="username"
                    value={users.username}
                    
                    />
                </label>

                <label>
                    Contact: 
                    <input 
                    type="tel" 
                    placeholder='Enter Phom number'
                    onChange={handleInput}
                    name="contact"
                    value={users.contact}
                    required
                    />
                </label>

                <label >
                    Email: 
                    <input 
                    type="email" 
                    placeholder='Enter Email'
                    onChange={handleInput}
                    name="email"
                    value={users.email}
                    ref={error}
                    required
                    />
                </label>
                <span ref={errMex} style={{color:"red"}}></span>

                <label>
                    Password: 
                    <input 
                    type="password" 
                    placeholder='Enter Password'
                    onChange={handleInput}
                    name="pwd"
                    value={users.pwd}
                    required
                    />
                </label>

                <label>
                    Date Of Birth 
                    <input 
                    type="date" 
                    placeholder='Enter Date Of birth'
                    onChange={handleInput}
                    name="dob"
                    value={users.dob}
                    required
                    />
                </label>

                <label>
                    Place: 
                    <input
                     type="text" 
                     placeholder='Enter your address'
                     onChange={handleInput}
                     name="address"
                     value={users.address}
                     required
                    />
                </label>
                <button>Register</button>
            </form>
        </div>
       </div>
    </>
  )
}

export default UserRegistationForm
