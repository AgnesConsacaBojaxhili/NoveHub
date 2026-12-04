import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify'

const CartItems = () => {
    let [itemsData,setItemsData]=useState([])
    let fetchAipCartItems=async()=>{
        let cartItems=await axios.get(`http://localhost:4000/cartitems`)
        setItemsData(cartItems.data)
    }
    useEffect(()=>{
        fetchAipCartItems()
    },[])
    // console.log(itemsData[0])

    let del=async(id)=>{
        let bool=window.confirm(`Do you want to delete this from your cart?`)
        try {
            if(bool){
                await axios.delete(`http://localhost:4000/cartitems/${id}`)
                toast.success("Product is deleted from the cart")
                window.location.reload()
            }else{
                toast.warn("product is not deleted from cart")
            }
        } catch (error) {
            toast.warn(`Product is not deleted`)
        }
    }

    let total = itemsData.reduce((sum, item) => sum + Math.round(item.price * 95), 0)
  return (
    <>
        <div className="cart-items">
            <h1>Cart items</h1>
            {itemsData?.length == 0?
                <h1 style={{color:"#ff9fd4"}}>Shop More!!</h1>
                :
                <>
                <table>
                <thead>
                    <tr>
                        <th>Sl No.</th>
                        <th>Title</th>
                        <th>Image</th>
                        <th>Category</th>
                        <th>Price</th>
                        <th>Delete</th>
                    </tr>
                </thead>
                <tbody>
                    {itemsData.map((e,i)=>{
                        let {id,title,image,category,price}=e
                        return(
                            <tr key={i}>
                                <th>{i+1}</th>
                                <td>{title}</td>
                                <td><img src={image} alt="no Image" /></td>
                                <td>{category}</td>
                                <td>₹{Math.round(price*95)}</td>
                                <td><button onClick={()=>del(id)}>Delete</button></td>
                            </tr>
                        )
                    })}
                </tbody>
                
            </table>
            <h2>Total:₹{total}</h2>
                </>
            }
        </div>
    </>
  )
}

export default CartItems
