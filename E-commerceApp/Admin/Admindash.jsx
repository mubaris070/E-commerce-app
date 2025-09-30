import axios from 'axios';
import React, { useEffect, useState } from 'react';
import styles from './admindash.module.css';
import { FaUsers, FaShoppingCart, FaBoxOpen } from "react-icons/fa";
import AdminLayout from './Adminnavbar';
import AdminBarchart from './AdminBarchart';
import Piechart from './Piechart';
import OrderChart from './Graphchart';

function Admindash() {
  const [users, setUsers] = useState(0);
  const [products, setProducts] = useState(0);
  const [orders, setOrders] = useState(0);

  useEffect(() => {
    async function fetch() {
      try {
        const userRes = await axios.get("http://localhost:5001/users");
        const prodRes = await axios.get("http://localhost:5001/products");

        setUsers(userRes.data.length);
        setProducts(prodRes.data.length);

        const totalOrdr = userRes.data.reduce(
          (acc, user) => acc + (user.orders ? user.orders.length : 0),
          0
        );
        setOrders(totalOrdr);
      } catch (err) {
        console.log("error", err);
      }
    }
    fetch();
  }, []);

  return (
    <>
      {/* Layout first */}
      <AdminLayout />

      {/* Then dashboard content */}
      <div className={styles.dashboard}>
        <h1 className={styles.heading}>Dashboard Overview</h1>

        {/* Stat Cards */}
        <div className={styles.cards}>
          <div className={styles.card}>
            <FaUsers className={styles.icon} />
            <h3>Total Users</h3>
            <p  style={{fontSize:"20px" ,fontWeight:"2rem"}}>{users}</p>
          </div>
          <div className={styles.card}>
            <FaShoppingCart className={styles.icon} />
            <h3>Total Products</h3>
            <p style={{fontSize:"20px" ,fontWeight:"2rem"}}>{products}</p>
          </div>
          <div className={styles.card}>
            <FaBoxOpen className={styles.icon} />
            <h3>Total Orders</h3>
            <p  style={{fontSize:"20px" ,fontWeight:"2rem"}}>{orders}</p>
          </div>
        </div>

        <AdminBarchart />
        <Piechart />
        <OrderChart/>
      </div>
    </>
  );
}

export default Admindash;
