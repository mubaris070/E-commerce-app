import axios from 'axios';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import styles from './orderdetail.module.css';

function Orderdetail() {
  const email = localStorage.getItem("email");

  const [address, setAddress] = useState({
    name: "",
    email: "",
    phone: "",
    pincode: "",
    address: "",
    city: ""
  });

  const [payment, setPayment] = useState({
    method: "",
    upi: ""
  });

  const [errors, setErrors] = useState({});

  const change = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const changemethod = (e) => {
    setPayment({ ...payment, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let newerror = {};
    if (!address.name || address.name.length < 5) newerror.name = "Name must be at least 5 characters";
    if (!address.email) newerror.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(address.email)) newerror.email = "Email is invalid";
    if (!address.phone) newerror.phone = "Phone no is required";
    else if (!/^\d{10}$/.test(address.phone)) newerror.phone = "Phone no must be 10 digits";
    if (!address.pincode) newerror.pincode = "Pincode is required";
    else if (!/^\d{6}$/.test(address.pincode)) newerror.pincode = "Pincode must be 6 digits";
    if (!address.address || address.address.length < 10) newerror.address = "Please enter full address";
    if (!address.city || address.city.length < 3) newerror.city = "City is required";
    if (!payment.method) newerror.method = "Please select a payment method";
    if (payment.method === "UPI" && !payment.upi) newerror.upi = "Enter UPI ID";
    return newerror;
  };

  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    const valid = validate();
    setErrors(valid);

    if (Object.keys(valid).length === 0) {
      if (!email) {
        toast.error("Please login before placing order");
        return;
      }

      try {
        const res = await axios.get(`http://localhost:5001/users?email=${email}`);
        const user = res.data[0];
        const order = user.cart || [];

        await axios.put(`http://localhost:5001/users/${user.id}`, {
          ...user,
          orders: [...(user.orders || []), ...order], // keep old + add new
          cart: []
        });

        setAddress({
          name: "",
          email: "",
          phone: "",
          pincode: "",
          address: "",
          city: ""
        });

        setPayment({ method: "", upi: "" });
        toast.success("Order placed successfully");

        nav("/delivery"); // redirect to home or order confirmation page
      } catch (err) {
        console.log("Error:", err);
        toast.error("Something went wrong while placing order!");
      }
    }
  };

  return (
   <div className={styles.orderContainer}>
  <h2 className={styles.heading}>Order Details</h2>
  <form onSubmit={submit}>
    <label>Name:</label>
    <input
      type="text"
      name="name"
      value={address.name}
      placeholder="Enter name"
      onChange={change}
    />
    {errors.name && <p className={styles.errorMsg}>{errors.name}</p>}

    <label>Email:</label>
    <input
      type="email"
      name="email"
      value={address.email}
      placeholder="Enter email"
      onChange={change}
    />
    {errors.email && <p className={styles.errorMsg}>{errors.email}</p>}

    <label>Phone:</label>
    <input
      type="text"
      name="phone"
      value={address.phone}
      placeholder="Enter phone no"
      onChange={change}
    />
    {errors.phone && <p className={styles.errorMsg}>{errors.phone}</p>}

    <label>Pincode:</label>
    <input
      type="text"
      name="pincode"
      value={address.pincode}
      placeholder="Enter pincode"
      onChange={change}
    />
    {errors.pincode && <p className={styles.errorMsg}>{errors.pincode}</p>}

    <label>Address:</label>
    <textarea
      name="address"
      value={address.address}
      placeholder="Enter address"
      onChange={change}
    />
    {errors.address && <p className={styles.errorMsg}>{errors.address}</p>}

    <label>City:</label>
    <input
      type="text"
      name="city"
      value={address.city}
      placeholder="City/Town"
      onChange={change}
    />
    {errors.city && <p className={styles.errorMsg}>{errors.city}</p>}

    <h4>Payment Method</h4>
    <label>
      <input
        type="radio"
        name="method"
        value="COD"
        onChange={changemethod}
      />
      Cash on Delivery
    </label>
    <label>
      <input
        type="radio"
        name="method"
        value="UPI"
        onChange={changemethod}
      />
      UPI
    </label>
    {errors.method && <p className={styles.errorMsg}>{errors.method}</p>}

    {payment.method === "UPI" && (
      <>
        <input
          type="text"
          name="upi"
          value={payment.upi}
          placeholder="Enter UPI ID"
          onChange={changemethod}
        />
        {errors.upi && <p className={styles.errorMsg}>{errors.upi}</p>}
      </>
    )}

    <button type="submit">Deliver Here</button>
  </form>
</div>

  );
}

export default Orderdetail;
