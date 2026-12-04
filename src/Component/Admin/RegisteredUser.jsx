import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify'

const RegisteredUsers = () => {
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
    console.log(usersData)

    let handleDelete=async(id,name)=>{
        try {
           let bool=window.confirm(`DO you want to delete the ${name} details?`)
           if(bool){
            await axios.delete(`http://localhost:4000/users/${id}`)
            toast.success(`${name} Data is deleted`)
            setTimeout(()=>{
                window.location.reload()
            },2000)
           }
           else{
            toast.warn(`user details is not deleted `)
           }
        } catch (error) {
            toast.error(`user details is not deleted: ${error}`)
            
        }
    }
  return (
    <>
      <div className="registred-users">
        <h1>Registered Users</h1>
        <div className="container">
            <table>
                <thead>
                    <tr>
                        <th>Slno</th>
                        <th>User Name</th>
                        <th>Contact</th>
                        <th>Email</th>
                        <th>Password</th>
                        <th>date Of Birth</th>
                        <th>Age</th>
                        <th>Place</th>
                        <th>Delete</th>
                    </tr>
                </thead>
                <tbody>
                    {usersData.map((elem,index)=>{
                        let{id,username,contact,email,pwd:password,dob,address:place}=elem

                        return(
                            <tr key={index}>
                                <td>{index+1}</td>
                                <td>{username}</td>
                                <td>{contact}</td>
                                <td>{email}</td>
                                <td onClick={()=>alert(`Password:${password}`)}>******</td>
                                <td>{dob ? new Date().getFullYear() - Number(dob.slice(0,4)) : "-"}</td>
                                <td>{new Date().getFullYear()-dob.slice(0,4)}</td>
                                <td>{place}</td>
                                <td>
                                    <button onClick={()=>{handleDelete(id,username)}}>
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        )

                    })}
                </tbody>
            </table>
        </div>

      </div>
    </>
  )
}

export default RegisteredUsers