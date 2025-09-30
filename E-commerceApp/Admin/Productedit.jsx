import axios from 'axios'
import React, { useState, useEffect } from 'react'
import AdminLayout from './Adminnavbar'
import styles from './productadd.module.css'
import { useParams, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

function Productedit() {
  const { id } = useParams()       // get product id from route
  const nav = useNavigate()
  const [product, setProduct] = useState({
    id: '',
    name: '',
    price: '',
    image: '',
    description: ''
  })

  
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`http://localhost:5001/products/${id}`)
        setProduct(res.data)
      } catch (err) {
        console.log("Error fetching product:", err)
      }
    }
    fetchProduct()
  }, [id])

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await axios.put(`http://localhost:5001/products/${id}`, product)
      toast.success("Product updated successfully!")
      nav('/admin/products')  
    } catch (err) {
      console.log("Error updating product:", err)
      toast.error("Failed to update product")
    }
  }

  return (
    <>
      {/* <AdminLayout /> */}
      <div className={styles.container}>
        <h2 className={styles.heading}>Edit Product</h2>
        <form className={styles.form} onSubmit={handleSubmit}>
          <input
            type="text"
            name="id"
            placeholder="Product ID"
            value={product.id}
            onChange={handleChange}
            required
            disabled   
          />
          <input
            type="text"
            name="name"
            placeholder="Product Name"
            value={product.name}
            onChange={handleChange}
            required
          />
          <input
            type="number"
            name="price"
            placeholder="Price"
            value={product.price}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="image"
            placeholder="Image URL"
            value={product.image}
            onChange={handleChange}
          />
          <textarea
            name="description"
            placeholder="Description"
            value={product.description}
            onChange={handleChange}
            rows="4"
          />
          <button type="submit" className={styles.submitBtn}>Update Product</button>
        </form>
      </div>
    </>
  )
}

export default Productedit
