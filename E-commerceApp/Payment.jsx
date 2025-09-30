import React from "react";
import styles from "./payment.module.css";
import { Link } from "react-router-dom";

function Payment({ cart }) {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = subtotal > 6000 ? subtotal * 0.1 : 0;
  const shipping = subtotal > 0 ? 10 : 0;
  const total = subtotal - discount + shipping;

  return (
    <div className={styles.summaryBox}>
      <h3>PRICE DETAILS</h3>
      <hr />
      <p>
        Price ({cart.length} items) <span>₹{subtotal.toFixed(2)}</span>
      </p>
      <p>
        Discount{" "}
        <span style={{ color: discount > 0 ? "green" : "black" }}>
          -₹{discount.toFixed(2)}
        </span>
      </p>
      <p>
        Delivery Charges{" "}
        <span style={{ color: shipping === 0 ? "green" : "black" }}>
          {shipping === 0 ? "FREE" : `₹${shipping.toFixed(2)}`}
        </span>
      </p>
      <hr />
      <h4>
        Total Amount <span>₹{total.toFixed(2)}</span>
      </h4>
    <Link to={cart.length === 0 ? '/cart':'/orderdtl'}><button className={styles.checkoutBtn}>PLACE ORDER</button></Link>  
    </div>
  );
}

export default Payment;
