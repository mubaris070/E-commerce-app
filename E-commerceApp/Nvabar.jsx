import React, { useContext, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiSearch, FiShoppingCart, FiMenu, FiX } from 'react-icons/fi';
import { FaSignOutAlt, FaSignInAlt, FaHeart, FaTruck} from 'react-icons/fa';
import './navbar.css';
import { Cont } from './Search';
import axios from 'axios';

function Navbar() {
  const email = localStorage.getItem("email")
  const { search, setSearch,cart,setCart } = useContext(Cont);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false); 
  // const[item,setItem]=useState({})
  const nav = useNavigate();


  useEffect(() => {
     axios .get(`http://localhost:5001/users?email=${email}`)
     .then((res) => {
        const user = res.data[0];
        const usercart = user.cart || [];
        setCart(usercart)
     })
       .catch((err) => console.log("Error occurred", err));
         }, []);
  

  const handleSearch = (e) => {
    e.preventDefault();
    // alert(`Searching for: ${search}`);
    setSearch('');
  };

  function handleLogout() {
    localStorage.removeItem("isLogged");
    // localStorage.removeItem("logged")
    localStorage.removeItem("email");
    localStorage.removeItem("role")
    nav('/login');
  }

  const isLoggedIn = localStorage.getItem("isLogged") === "true";
  // const log = localStorage.getItem("logged") === "true";

  console.log("cart:",cart.length);
  

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <Link to="/home">SneakerWorld</Link>
      </div>

      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
      </button>

      <ul className={`navbar-center ${menuOpen ? 'show' : ''}`}>
        <li><Link to="/home" onClick={() => setMenuOpen(false)}>Home</Link></li>
        <li><Link to="/about" onClick={() => setMenuOpen(false)}>About</Link></li>

        <li
          className="dropdown"
          onMouseEnter={() => setDropdownOpen(true)}
          onMouseLeave={() => setDropdownOpen(false)}
        >
          <span>Category</span>
          <ul className={`dropdown-menu ${dropdownOpen ? 'show' : ''}`}>
            <li><Link to="/Adidas" onClick={() => setMenuOpen(false)}>Adidas</Link></li>
            <li><Link to="/Nike" onClick={() => setMenuOpen(false)}>Nike</Link></li>
            <li><Link to="/Puma" onClick={() => setMenuOpen(false)}>Puma</Link></li>
            <li><Link to="/NewBalance" onClick={() => setMenuOpen(false)}>NewBalance</Link></li>
            <li><Link to="/Asics" onClick={() => setMenuOpen(false)}>Asics</Link></li>
          </ul>
        </li>
      </ul>

      <div className={`navbar-right ${menuOpen ? 'show' : ''}`}>
  <div className="search-container">
    <form onSubmit={handleSearch}>
      <input
        type="text"
        placeholder="Search sneakers..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className='input'
      />
      <button type='submit' className='subm'><FiSearch /></button>
    </form>
  </div>

  {/* Delivery Icon */}
  <div className="delivery-icon">
    {isLoggedIn ? (
      <Link to="/delivery" onClick={() => setMenuOpen(false)}>
        <FaTruck size={20} color="rgba(246, 240, 240, 1)" title="My Orders" />
      </Link>
    ) : (
      <Link to="/login" onClick={() => setMenuOpen(false)}>
        <FaTruck size={20} color="rgba(240, 234, 234, 1)" title="Login to view orders" />
      </Link>
    )}
  </div>

  {/* Wishlist Icon */}
  <div className="wishlist-icon">
    {isLoggedIn ? (
      <Link to="/wishlist" onClick={() => setMenuOpen(false)}>
        <FaHeart size={20} color="red" />
      </Link>
    ) : (
      <Link to="/login" onClick={() => setMenuOpen(false)}>
        <FaHeart size={20} color="red" />
      </Link>
    )}
  </div>

  {/* Cart Icon */}
  <div className="cart-icon">
    {isLoggedIn ? (
      <Link to="/cart" onClick={() => setMenuOpen(false)}>
        <FiShoppingCart size={20} />
        {cart.length > 0 && <span className='cartBadge'>{cart.length}</span>}
      </Link>
    ) : (
      <Link to="/login" onClick={() => setMenuOpen(false)}>
        <FiShoppingCart size={20} />
      </Link>
    )}
  </div>

  {/* Login / Logout */}
  <div>
    {isLoggedIn ? (
      <button onClick={() => { handleLogout(); setMenuOpen(false); }} className="logout">
        <FaSignOutAlt /> Logout
      </button>
    ) : (
      <button className="loginBtn">
        <Link to="/login" className="login" onClick={() => setMenuOpen(false)}>
          <FaSignInAlt /> Login
        </Link>
      </button>
    )}
  </div>
</div>
    </nav>
  );
}

export default Navbar;
