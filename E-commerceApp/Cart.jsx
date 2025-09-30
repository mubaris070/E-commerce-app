import React from 'react'
import axios from 'axios'
import { toast } from "react-toastify";  // ✅ import toast


async function Cart(product,cart,setCart) {
  const email = localStorage.getItem("email")
  console.log(product)
  try{
    if(!email){
      console.error("User email not founded")
      return;
    }

    const res = await axios.get(`http://localhost:5001/users?email=${email}`)
    const user = await res.data[0]
    console.log(user)

    // if(!user){
    //   console.error("User not found")
    //   return;
    // }

    let updatedcart

    const exCart = user.cart || []
    const cartitem = exCart.find(item => item.id === product.id)

    if(cartitem){
      updatedcart = exCart.map(p=>
        p.id === product.id ?{...p,quantity: (p.quantity) +1}: p
      )
    }else{
      updatedcart=[...exCart,{...product,quantity:1}]
    }
    await axios.patch(`http://localhost:5001/users/${user.id}`,{
      cart:updatedcart
    })
    setCart(updatedcart)
    console.log("Cart updated Successfully");
     toast.success(`item added to cart 🛒`);
  }
  catch(err){
    console.log(err)
  }
    

}

export default Cart