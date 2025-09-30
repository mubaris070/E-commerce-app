import React, { useContext, useEffect } from 'react'
import { Cont } from './Search'
import axios from 'axios'
import Cart from './Cart';
 import   "./wish.css";
import Navbar from './Nvabar';

function Wishview() {
    const{search,wishlist,setWishlist,cart,setCart} = useContext(Cont)
    const email = localStorage.getItem("email")

    // function prpp(e){
    //   e.stopPropagation()
    // }

    useEffect(()=>{
        axios.get(`http://localhost:5001/users?email=${email}`)
    .then((res)=>{
        const dat = res.data[0]
        const user = dat.wishlist || []
        setWishlist(user)
    })
    .catch((err)=>console.log("error occur",err))
    },[email])

   
  return (
    <>
    <Navbar/>

  <div className="wishlistContainer">
  {wishlist.map((product) => (
    <div key={product.id} className="wishCard">
      <img src={product.image} alt={product.name} className="wishImage" />
      <div className="wishInfo">
        <h3 className="wishName">{product.name}</h3>
        <p className="wishtDescription">{product.description}</p>
        <p className="wishPrice">₹{product.price}</p>
        <button className="wishtButton"
              onClick={(e) => {
                e.stopPropagation();
                Cart(product, cart, setCart);
              }}>
              Add to Cart</button>
      </div>
    </div>
  ))}
</div>
</>
  )
}

export default Wishview