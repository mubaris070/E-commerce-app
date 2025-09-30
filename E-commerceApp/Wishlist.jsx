import axios from 'axios'
import React from 'react'
import { toast } from 'react-toastify'

 async function Wishlist(product,setWishlist,favour,setFavor) {
    const email = localStorage.getItem("email")
    console.log(product)
    if(!email){
        toast.error("Please login...")
        return;
    }
  try{
    const res = await axios.get(`http://localhost:5001/users?email=${email}`)
    const user = res.data[0]

    const exwish = user.wishlist || []
    const wishitem = exwish.find(itm => itm.id === product.id )
    let updatewish;

    if(wishitem){
        updatewish =exwish.filter(wishid => wishid.id !== product.id)
        setFavor(false)
        toast.info("Item removed from Wishlist")
    }else{
        updatewish = [...exwish,product]
        setFavor(true)
        toast.success("Item added to Wishlist")
    }
    await axios.patch(`http://localhost:5001/users/${user.id}`,{
      wishlist:updatewish })
    setWishlist(updatewish)

  }
 catch(err){console.log("Erro",err)};

  
}

export default Wishlist