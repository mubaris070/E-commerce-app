import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react';
import './common.css'; // Import the common CSS file
import Navbar from '../Nvabar';
import { Cont } from '../Search';
import Cart from "../Cart";


function Adidas() {
  const [adidas, setAdidas] = useState([]);
    const { cart,setCart } = useContext(Cont);
    function stopprop(e){
    e.stopPropagation()
  }
  

  useEffect(() => {
    axios.get("http://localhost:5001/products")
      .then((res) => {
        const item = res.data.filter((product) =>
          product.name === "Adidas"
        );
        setAdidas(item);
      })
      .catch(err => console.log("Error occurred", err));
  }, []);

  return (
    <>
    <Navbar/>
   <div className="adidas-container">
  {adidas.map(product => (
    <div key={product.id} className="adidas-card">
      <img src={product.image} alt={product.name} className="adidas-image" />
      <div className="adidas-info">
        <h3 className="adidas-name">{product.name}</h3>
        <p className="adidas-description">{product.description}</p>
        <p className="adidas-price">₹{product.price}</p>
        <button
          onClick={(e) => {
            stopprop(e);
            Cart(product, cart, setCart);
          }}
          className="adidas-button"
        >
          Add to Cart
        </button>
      </div>
    </div>
  ))}
</div>
    </>
  );
}

export default Adidas;
