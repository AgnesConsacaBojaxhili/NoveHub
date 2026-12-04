import axios from 'axios'
import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const Products = () => {

  // fetching API
  let [products,setProducts] =useState([])
  let fetchApi= async()=>{
    let apiResp=await axios.get("http://localhost:4000/products")
    setProducts(apiResp.data)
  }
  useEffect(()=>{
    fetchApi()
  },[])


  // console.log(products)
  const navigate=useNavigate()
  const location=useLocation()
  let bool=location.pathname.startsWith("/adminportal")
  let viewMore=(id)=>{
    bool ?
    navigate(`/adminportal/viewmore/${id}`)
    :
    navigate(`/usersportal/viewmore/${id}`)    
  }

  // Category
  // let [fill,setFill] = useState([])
  // let [newFill,setNewFill] = useState(products)
  let catogryArray=["All","men's clothing","jewelery","electronics","women's clothing"]
  // let filterCatogry=(e)=>{
  //   let cateogryName=e.target.innerText
  //   let fet=newFill.filter(x=> x.category === cateogryName)
  //   setNewFill(fet)
  // }

  let [selectedCat, setSelectedCat] = useState("All")

  let filteredProducts = selectedCat === "All" ? products : products.filter(x => x.category === selectedCat)
  return (
    <div>
      <div className="products">
        <div className="heading">Productes
          {bool &&
            <button onClick={()=>navigate(`/adminportal/addproduct`)}>Add Product</button>
          }
        </div>
        
        <div className="catgoery">
          {catogryArray.map((elem,i)=>{
            return <button key={i} onClick={_=>setSelectedCat(elem)}>{elem}</button>
          })} 
        </div>


        <div className="cards">
          {filteredProducts.map((e,i)=>{
            let {id,title,price,category,image,rating}=e
            return(
              <div className="card" key={i}>
                <div className="cat">{category}</div>
                <img src={image} alt="" />
                <div className="title">{title}</div>
                <div className="box">
                  <div className="rating">{rating.rate}⭐({rating.count})</div>
                  <div className="price">₹{Math.round(price*95)}</div>
                </div>
                <button onClick={()=> viewMore(id)}>View More</button>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default Products
