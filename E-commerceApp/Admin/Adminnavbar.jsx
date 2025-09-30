import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaTachometerAlt, FaUsers, FaBoxOpen, FaShoppingCart, FaBell, FaUserCircle, FaBars, FaTimes, FaSignOutAlt } from "react-icons/fa";
import styles from "./AdminSidebar.module.css";

function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
  const nav = useNavigate()



  function handleLogout() {
    localStorage.removeItem("isLogged");
    // localStorage.removeItem("logged")
    localStorage.removeItem("email");
    localStorage.removeItem("role")
  nav("/login", { replace: true });
  }

  return (
    <div className={styles.wrapper}>
      {/* Sidebar */}
      <aside className={`${styles.sidebar} ${sidebarOpen ? styles.open : ""}`}>
        <div className={styles.sidebarHeader}>
          <h2>SneakerWorld</h2>
          <button className={styles.closeBtn} onClick={toggleSidebar}>
            <FaTimes />
          </button>
        </div>
        <nav className={styles.menu}>
          <Link to="/admin/dashboard" className={styles.menuItem}>
            <FaTachometerAlt /> Dashboard
          </Link>
          <Link to="/admin/users" className={styles.menuItem}>
            <FaUsers /> Users
          </Link>
          <Link to="/admin/products" className={styles.menuItem}>
            <FaBoxOpen /> Products
          </Link>
          <Link to="/admin/orders" className={styles.menuItem}>
            <FaShoppingCart /> Orders
          </Link>
        </nav>
        <div className={styles.logout}>
          <button onClick={()=>handleLogout()}>
            <FaSignOutAlt /> Logout
          </button>
        </div>
      </aside>

      {/* Top Navbar */}
      <header className={styles.topNavbar}>
        <button className={styles.hamburger} onClick={toggleSidebar}>
          <FaBars />
        </button>
        <div className={styles.brand}>SneakerWorld Admin Panel</div>
        <div className={styles.topRight}>
          <FaBell className={styles.icon} />
          {/* <FaUserCircle className={styles.icon} /> */}
        </div>
      </header>
    </div>
  );
}

export default AdminLayout;
