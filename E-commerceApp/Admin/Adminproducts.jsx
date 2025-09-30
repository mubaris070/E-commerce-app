import axios from 'axios'
import React, { useEffect, useState } from 'react'
import AdminLayout from './Adminnavbar'
import styles from './adminproduct.module.css'
import { useNavigate } from 'react-router-dom'

function AdminProduct() {
    const nav = useNavigate()
  const [products, setProducts] = useState([])

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get('http://localhost:5001/products')
        setProducts(res.data)
      } catch (err) {
        console.log('Error fetching products:', err)
      }
    }
    fetchProducts()
  }, [])

  // Delete product
  const deleteProduct = async (id) => {
    try {
      await axios.delete(`http://localhost:5001/products/${id}`)
      setProducts(prev => prev.filter(p => p.id !== id))
    } catch (err) {
      console.log('Error deleting product:', err)
    }
  }

  return (
    <>
      <AdminLayout />
      <div className={styles.container}>
        <h2 className={styles.heading}>Admin Products</h2>

        {/* Add Product Button */}
        <div style={{ marginBottom: '20px', textAlign: 'right' }}>
          <button onClick={() => nav('/admin/productadd')} className={styles.addBtn}>Add Product</button>
        </div>

        {/* Product Table */}
        <div className={styles.card}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Price</th>
                <th>Image</th>
                <th>Description</th>
                <th>Delete</th>
              </tr>
            </thead>
            <tbody>
              {products.length > 0 ? products.map(p => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>{p.name}</td>
                  <td>₹{p.price}</td>
                  <td>{p.image && <img src={p.image} alt={p.name} className={styles.img} />}</td>
                  <td>{p.description}</td>
                  <td>
                   <button onClick={() => nav(`/admin/productedit/${p.id}`)} className={styles.edit}>Edit</button>
                    <button className={styles.delete} onClick={() => deleteProduct(p.id)}>Delete</button>

                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="6">No Products Found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}

export default AdminProduct
