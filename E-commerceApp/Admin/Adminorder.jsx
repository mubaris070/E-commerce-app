import React, { useEffect, useState } from "react";
import axios from "axios";
import AdminLayout from "./Adminnavbar";
import styles from './adminorder.module.css';

function AdminOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get("http://localhost:5001/users");
        const allUsers = res.data;

        const allOrders = allUsers.flatMap((user) =>
          (user.orders || []).map((order) => ({
            ...order,
            userId: user.id,
            userEmail: user.email,
          }))
        );

        setOrders(allOrders);
      } catch (err) {
        console.error("Error fetching orders:", err);
      }
    };

    fetchOrders();
  }, []);

  const updateStatus = async (userId, orderId, newStatus) => {
    try {
      const res = await axios.get(`http://localhost:5001/users/${userId}`);
      const user = res.data;

      const updatedOrders = user.orders.map((o) =>
        o.id === orderId ? { ...o, status: newStatus } : o
      );

      await axios.patch(`http://localhost:5001/users/${userId}`, {
        orders: updatedOrders,
      });

      setOrders((prev) =>
        prev.map((o) =>
          o.id === orderId && o.userId === userId ? { ...o, status: newStatus } : o
        )
      );
    } catch (err) {
      console.error("Error updating order:", err);
    }
  };

  return (
    <>
      <AdminLayout/>
      <div className={styles.container}>
        <h2 className={styles.heading}>All Users Orders</h2>
        {orders.length > 0 ? (
          <div className={styles.card}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>User Email</th>
                  <th>Product Id</th>
                  <th>Name</th>
                  <th>Image</th>
                  <th>Price</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id + order.userId}>
                    <td>{order.userEmail}</td>
                    <td>{order.id}</td>
                    <td>{order.name}</td>
                    <td>
                      <img src={order.image} alt={order.name} className={styles.img}/>
                    </td>
                    <td>₹{order.price}</td>
                    <td>
                   <span className={`${styles.status} ${order.status?.toLowerCase() || "pending"}`}>
                   {order.status || "Pending"}
                   </span>
                    </td>
                    <td>
                      {order.status === "Delivered" ? (
                        <button
                          className={`${styles.actionBtn} ${styles.pending}`}
                          onClick={() => updateStatus(order.userId, order.id, "Pending")}
                        >
                          Mark Pending
                        </button>
                      ) : (
                        <button
                          className={`${styles.actionBtn} ${styles.deliver}`}
                          onClick={() => updateStatus(order.userId, order.id, "Delivered")}
                        >
                          Mark Delivered
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p>No orders found.</p>
        )}
      </div>
    </>
  );
}

export default AdminOrders;
