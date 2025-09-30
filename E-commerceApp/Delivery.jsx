import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function Delivery() {
  const [orders, setOrders] = useState([])
  const email = localStorage.getItem("email")

  useEffect(() => {
    if (!email) return

    axios
      .get(`http://localhost:5001/users?email=${email}`)
      .then((res) => {
        const user = res.data[0]
        setOrders(user.orders || [])
      })
      .catch((err) => console.log("Error:", err))
  }, [email])

  // Calculate grand total of all orders
  const grandTotal = orders.reduce((acc, item) => acc + (item.price * item.quantity), 0)

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <h2>Your Orders</h2>
      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        <>
          <ul>
            {orders.map((item, i) => (
              <li
                key={i}
                style={{
                  border: '1px solid #ddd',
                  padding: '15px',
                  borderRadius: '8px',
                  marginBottom: '15px',
                  backgroundColor: '#f9f9f9',
                  display: 'flex',
                  alignItems: 'center'
                }}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  style={{ width: "100px", marginRight: "15px", borderRadius: "8px" }}
                />
                <div>
                  <h4>{item.name}</h4>
                  <p>Price per item: ₹{item.price}</p>
                  <p>Quantity: {item.quantity}</p>
                  <p>Total: ₹{item.price * item.quantity}</p>
                  <p style={{ fontSize: "14px", color: "#555" }}>{item.description}</p>
                  <p style={{ fontSize: "14px", color: "#555" }}>Status: {item.status}</p>
                </div>
              </li>
            ))}
          </ul>
          <div style={{ textAlign: "center", fontWeight: "bold", marginTop: "20px" }}>
            Grand Total: ₹{grandTotal}
          </div>
        </>
      )}
      <div style={{ textAlign: "center", marginTop: "30px" }}>
        <Link to="/">
          <button style={{
            padding: "10px 20px",
            borderRadius: "6px",
            border: "none",
            cursor: "pointer"
          }}>
            Back to Home
          </button>
        </Link>
      </div>
    </div>
  )
}

export default Delivery
