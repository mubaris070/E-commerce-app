import axios from 'axios'
import React, { useContext, useEffect, useState } from 'react'
import Navbar from '../Nvabar'
import { Cont } from '../Search';
import Cart from "../Cart";

function NewBalance() {
    const[newbalance,setNewbalance]=useState([])
        const { cart,setCart } = useContext(Cont);
        function stopprop(e){
        e.stopPropagation()
      }
    useEffect(()=>{
          axios.get("http://localhost:5001/products")
          .then((res)=>{
            const item = res.data.filter((product)=>(
                product.name==="NewBalance"
            ))
            setNewbalance(item)
          })
          .catch((err)=>console.log("Error occured",err) )

    },[])
  return (
    <>
    <Navbar/>
     <div className="adidas-container">
  {newbalance.map(product => (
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
  )
}

export default NewBalance