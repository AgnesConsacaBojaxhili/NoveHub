import axios from 'axios'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const AddProduct = () => {
    const nav = useNavigate()
    let allCatogries = ["men's clothing", "jewelery", "electronics", "women's clothing","books"]
    let [newProduct, setNewProduct] = useState({
        title: "",
        price: "",
        description: "",
        category: "",
        image: "",
        rating: {
            rate: "",
            count: ""
        }
    })
    let handleInput = (e) => {
        let key = e.target.name
        let val = e.target.value

        if (key === "rate" || key === "count") {
            setNewProduct({
                ...newProduct,
                rating: {
                    ...newProduct.rating,
                    [key]: val
                }
            })
        } else {
            setNewProduct({
                ...newProduct,
                [key]: val
            })
        }
    }
    let handleSubmmit = async (e) => {
        e.preventDefault()
        let { title, price, description, category, image, rating } = newProduct
        if (!title.trim() || !price || !description.trim() || !category || !image.trim() || !rating.rate || !rating.count) {
            toast.error("Please fill in all the fields")
            return
        }
        if (isNaN(Number(price)) || isNaN(Number(rating.rate)) || isNaN(Number(rating.count))) {
            toast.error("Price, rating and count must be numbers")
            return
        }
        let storingProduct = {
            ...newProduct,
            price: Number(newProduct.price),
            rating: {
                rate: Number(newProduct.rating.rate),
                count: Number(newProduct.rating.count)
            }
        }
        try {
            await axios.post(`http://localhost:4000/products`, storingProduct)
            toast.success("Product is added")
            nav(`/adminportal/products`)
        } catch (e) {
            toast.error(`Product is not added: ${e}`)
        }
    }

    return (
        <div>
            <div className="add-product">
                <h1>Add product</h1>
                <div className="formbox">
                    <form action="">
                        <div className="form-head">
                            <h3>Enter Details to add product</h3>
                            <span className="close" onClick={() => nav(`/adminportal/products`)}>❌</span>
                        </div>
                        <div className="inputfeild">
                            <input
                                type="text"
                                placeholder='Enter Title'
                                onChange={handleInput}
                                name="title"
                                value={newProduct.title}
                                required
                            />
                            <input
                                type="text"
                                placeholder='Enter Price'
                                onChange={handleInput}
                                name="price"
                                value={newProduct.price}
                                required
                            />
                            <input
                                type="text"
                                placeholder='Enter Description'
                                onChange={handleInput}
                                name="description"
                                value={newProduct.description}
                                required
                            />
                            <select name="category" value={newProduct.category} onChange={handleInput}>
                                <option value="">----select catogery----</option>
                                {allCatogries.map((e, i) => {
                                    return <option key={i} value={e} onChange={handleInput}>{e}</option>
                                })}
                            </select>
                            <input
                                type="text"
                                placeholder='Enter Image url'
                                onChange={handleInput}
                                name="image"
                                value={newProduct.image}
                                required
                            />
                            <input
                                type="text"
                                placeholder='Enter Rrting'
                                onChange={handleInput}
                                name="rate"
                                value={newProduct.rating.rate}
                                required
                            />
                            <input
                                type="text"
                                placeholder='Enter Count'
                                onChange={handleInput}
                                name="count"
                                value={newProduct.rating.count}
                                required
                            />
                        </div>
                        <button
                            id='btn'
                            onClick={handleSubmmit}
                        >
                            Add Product
                        </button>
                        {/* <input id='btn' type="submit" /> */}
                    </form>
                </div>
            </div>
        </div>
    )
}

export default AddProduct
