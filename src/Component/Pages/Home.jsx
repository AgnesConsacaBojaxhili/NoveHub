import axios from 'axios'
import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const Home = () => {
  let nav = useNavigate()
  let { pathname } = useLocation()
  let isAdmin = pathname.startsWith("/adminportal")
  let base = pathname.split("/")[1]   // "adminportal" or your users portal's first path word

  let [products, setProducts] = useState([])
  let [users, setUsers] = useState([])

  useEffect(() => {
    axios.get("http://localhost:4000/products")
      .then(r => setProducts(r.data))
      .catch(() => console.log("products API error"))
    if (isAdmin) {
      axios.get("http://localhost:4000/users")
        .then(r => setUsers(r.data))
        .catch(() => console.log("users API error"))
    }
  }, [isAdmin])

  let categoryList = [...new Set(products.map(p => p.category).filter(Boolean))]
  let rated = products.filter(p => Number(p.rating?.rate) > 0)
  let avgRating = rated.length
    ? (rated.reduce((sum, p) => sum + Number(p.rating.rate), 0) / rated.length).toFixed(1)
    : 0
  let recent = [...products].reverse().slice(0, 4)
  let topRated = [...products].sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0)).slice(0, 4)

  if (!isAdmin) {
    return (
      <div className="dash">
        <div className="hero">
          <h1>Shop. Discover. Delight.</h1>
          <p>Find your next favourite product at NovaHub.</p>
          <div className="hero-btns">
            <button onClick={() => nav(`/${base}/products`)}>Shop now</button>
          </div>
        </div>

        <div className="chips">
          {categoryList.map(c => (
            <span key={c} onClick={() => nav(`/${base}/products`)}>{c}</span>
          ))}
        </div>

        <h3 className="section-title">Top rated picks</h3>
        <div className="recent">
          {topRated.map(p => (
            <div className="recent-row" key={p.id}>
              <img src={p.image} alt={p.title} />
              <div className="recent-info">
                <b>{p.title}</b>
                <small>⭐ {p.rating?.rate} · {p.category}</small>
              </div>
              <div className="recent-price">₹{Math.round(p.price * 95)}</div>
              <button onClick={() => nav(`/${base}/viewmore/${p.id}`)}>View</button>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="dash">
      <div className="hero">
        <h1>Welcome back, Admin 👋</h1>
        <p>Here's what's happening in your store today.</p>
        <div className="hero-btns">
          <button onClick={() => nav('/adminportal/addproduct')}>+ Add Product</button>
          <button className="ghost" onClick={() => nav('/adminportal/products')}>View Products</button>
        </div>
      </div>

      <div className="stats">
        <div className="stat"><span>Products</span><h2>{products.length}</h2></div>
        <div className="stat"><span>Registered users</span><h2>{users.length}</h2></div>
        <div className="stat"><span>Categories</span><h2>{categoryList.length}</h2></div>
        <div className="stat"><span>Average rating</span><h2>{avgRating} ⭐</h2></div>
      </div>

      <h3 className="section-title">Recently added</h3>
      <div className="recent">
        {recent.map(p => (
          <div className="recent-row" key={p.id}>
            <img src={p.image} alt={p.title} />
            <div className="recent-info">
              <b>{p.title}</b>
              <small>{p.category}</small>
            </div>
            <div className="recent-price">₹{Math.round(p.price * 95)}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Home