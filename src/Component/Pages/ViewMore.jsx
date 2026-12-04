import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'

const ViewMore = () => {
    const navigate=useNavigate()

    let { pathname } = useLocation()
let portal = pathname.split("/")[1]   // "adminportal" or "usersportal"

    const prams=useParams()

    let bool=location.pathname.includes("/adminportal")


    let productId=prams.id
    // console.log(productId)

    let [product,setProduce]= useState({})
    let fetchsinglProduct=async () => {
        const apitRest= await axios.get(`http://localhost:4000/products/${productId}`)
        setProduce(apitRest.data)
    }

    let backToProducts=()=>{
        navigate(`/${portal}/products`)
    }

    useEffect(()=>{
        fetchsinglProduct()
    },[])
    
    let {id,title,price,category,image,rating,description}=product

    let goBack=()=>{
      bool?navigate("/adminportal"):navigate("/usersportal")
    }

    let delProduct= async (id)=>{
      if(
        window.confirm(`Do you want to delete this product?`)){
        await axios.delete(`http://localhost:4000/products/${id}`)
        toast.error("Product is deleted")
        navigate('/adminportal/products')
      }else{
        toast.warn("deletion is Cancelled!!!")      
      }
    }

    let addToCart=async()=>{
      try {
        let bool=window.confirm(` do you want to add this product into the cart?`)
        if(bool){
          await axios.post("http://localhost:4000/cartitems",product)
          toast.success(`Product is added to cart`)
        }else{
          toast.warn(`product is not added`)      
        }
      } catch (error) {
        toast.warn(`product is not added`)        
      }
    }

  return (
    <div>
      <div className="view-more">
        <img src={image} alt="" />
        <div className="card">
            <div className="top"><p>{category} </p><span onClick={backToProducts}>X</span> </div>
            <div className="title">{title}</div>
            <hr />
            <div className="dis"><p>Description:</p> <br /><p id='d'>{description}</p></div>
            <div className="box">
              <hr />
                <div className="rating">{rating?.rate}⭐({rating?.count})</div>
                <div className="price">₹{Math.round(price*95)}</div>
            </div>
            {bool?
              <button id="del" onClick={()=>delProduct(id)}>Delete</button>
            :
              <button id="add-to-cart" onClick={addToCart}>Add to cart</button>
            }
        </div>
      </div>
    </div>
  )
}

export default ViewMore
