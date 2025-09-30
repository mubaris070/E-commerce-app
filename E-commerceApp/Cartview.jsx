import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { Cont } from "./Search";
import styles from "./Cartview.module.css";
import Navbar from "./Nvabar";
import Payment from "./Payment";
import { Link } from "react-router-dom";

function Cartview() {
  const { search ,cart,setCart} = useContext(Cont);
  // const [cart, setCart] = useState([]);
  const email = localStorage.getItem("email");

  // Fetch cart on mount
  useEffect(() => {
    axios
      .get(`http://localhost:5001/users?email=${email}`)
      .then((res) => {
        const user = res.data[0];
        const usercart = user.cart || [];
        setCart(usercart);
      })
      .catch((err) => console.log("Error occurred", err));
  }, [email]);


  // Remove item
  async function Removeitm(product) {
    try {
      const res = await axios.get(`http://localhost:5001/users?email=${email}`);
      const user = res.data[0];
      const updated = user.cart.filter((item) => item.id !== product.id);

      await axios.patch(`http://localhost:5001/users/${user.id}`, {
        cart: updated,
      });

      setCart(updated);
      console.log("Product removed from cart");
    } catch (err) {
      console.log("Error occurred", err);
    }
  }


  // Increment quantity
  async function inc(product) {
    try {
      const res = await axios.get(`http://localhost:5001/users?email=${email}`);
      const user = res.data[0];
      const updatedCart = user.cart.map((itm) =>
        itm.id === product.id ? { ...itm, quantity: itm.quantity + 1 } : itm
      );

      await axios.patch(`http://localhost:5001/users/${user.id}`, {
        cart: updatedCart,
      });

      setCart(updatedCart);
      console.log("Qty updated successfully");
    } catch (err) {
      console.error("Error occurred", err);
    }
  }



  // Decrement quantity
  async function dec(product) {
    try {
      const res = await axios.get(`http://localhost:5001/users?email=${email}`);
      const item = res.data[0];
      const updatedcart = item.cart.map((prod) =>
        prod.id === product.id
          ? { ...prod, quantity: prod.quantity - 1 }
          : prod
      );
      await axios.patch(`http://localhost:5001/users/${item.id}`, {
        cart: updatedcart,
      });
      setCart(updatedcart);
      console.log("Quantity updated");
    } catch (erro) {
      console.log("Error", erro);
    }

  }

  return (
    <>
      <Navbar />
      <div className={styles.cartPage}>
        {/* Left side → Cart Items */}
        <div className={styles.cartItems}>
          {cart.length > 0 ? (
          cart.filter((product) =>
              search.toLowerCase() === ""
                ? product
                : product.name.toLowerCase().includes(search.toLowerCase())
            )
            .map((product) => (
           <div key={product.id} className={styles.productCard}>
  {/* Left column: image + buttons */}
  <div className={styles.productActions}>
    <img
      src={product.image}
      alt={product.name}
      className={styles.productImage}
    />

    <div className={styles.productQuantity}> 
      <button onClick={() => dec(product)} disabled={product.quantity <= 1}>-</button>
      <span style={{marginTop:"6px"}}>Qty: {product.quantity}</span>
      <button onClick={() => inc(product)} disabled={product.quantity >= 5}>+</button>
    </div>

    <button
      className={styles.productButton}
      onClick={() => Removeitm(product)}
    >
      Remove From Cart
    </button>
  </div>

  {/* Right column: product info */}
  <div className={styles.productInfo}>
    <h3 className={styles.productName}>{product.name}</h3>
    <p className={styles.productDescription}>{product.description}</p>
    <p className={styles.productPrice}>₹{product.price}</p>
  </div>
</div>
      ))):(
             <div className={styles.emptyCart}>
  <img
    src="https://cdn-icons-png.flaticon.com/512/11329/11329060.png"
    alt="Empty Cart"
    className={styles.emptyCartImg}
  />
  <h2>Your Cart is Empty</h2>
  <p>Looks like you haven’t added anything yet.</p>
 <Link to='/home'> <button className={styles.shopNowBtn}>Shop Now</button></Link>
</div>
            )}
        </div>

        {cart.length > 0 && (
             <div className={styles.cartSummary}>
          <Payment cart={cart} />
        </div> 
        )}
     
      </div>
    </>
  )
}

export default Cartview;
