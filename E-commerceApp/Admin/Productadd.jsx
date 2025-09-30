import axios from 'axios'
import React, { useState } from 'react'
import AdminLayout from './Adminnavbar'
import styles from './productadd.module.css'
import { toast } from 'react-toastify'

function Productadd() {
  const [product, setProduct] = useState({
    id: '',
    name: '',
    price: '',
    image: '',
    description: ''
  })

  const handleChange = (e) => {
    setProduct({...product,[e.target.name]:e.target.value})
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await axios.post("http://localhost:5001/products", product)
      toast.success("Product added successfully!")
      setProduct({ id: '', name: '', price: '', image: '', description: '' }) // reset form
    } catch (err) {
      console.log("Error adding product:", err)
      toast.error("Failed to add product")
    }
  }

  return (
    <>
      {/* <AdminLayout /> */}
      <div className={styles.container}>
        <h2 className={styles.heading}>Add New Product</h2>
        <form className={styles.form} onSubmit={handleSubmit}>
          <input
            type="text"
            name="id"
            placeholder="Product ID"
            value={product.id}
            onChange={handleChange}
            required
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
          <button type="submit" className={styles.submitBtn}>Add Product</button>
        </form>
      </div>
    </>
  )
}

export default Productadd
