import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import './prdctdtl.css';
 import { FaHeart, FaRegHeart } from 'react-icons/fa';

import Cart from './Cart';
import Navbar from './Nvabar';
import { Cont } from './Search';
import Wishlist from './Wishlist';

function Productdetails() {
    const{cart,setCart,setWishlist}=useContext(Cont)
    const { id } = useParams();
    const [detail, setDetail] = useState({}); // Use object instead of array
    const [favour,setFavor] = useState(false)

    // const [loading, setLoading] = useState(true);
      const isLoggedIn = localStorage.getItem("isLogged") === "true";


    useEffect(() => {
        axios.get(`http://localhost:5001/products/${id}`)
            .then((res) => {
            setDetail(res.data);
                // setLoading(false);
            })
            .catch((err) => {
                console.error("Error fetching product details", err);
                // setLoading(false);
            });
    }, [id]);


      useEffect(() => {
    const email = localStorage.getItem('email');
    if (!email || !detail.id) return;


   //used the heart icon red after the rendering/ without (useeffect)this heart icon moved to white
    axios
      .get(`http://localhost:5001/users?email=${email}`)
      .then((res) => {
        const user = res.data[0];
        const exwish = user.wishlist || [];
        const found = exwish.find((item) => item.id === detail.id);
        setFavor(found); // ✅ keep heart red if already in wishlist
      })
      .catch((err) => console.error('Error fetching wishlist', err));
  }, [detail]);


    return (
        <div style={{ textAlign: 'center' }}>
            <Navbar />
            <div className="productCard" > 
                <div className="wishlistIcon"  
                 onClick={() => Wishlist(detail, setWishlist, favour, setFavor)}>
                   {favour&&isLoggedIn ?( <FaHeart size={24} color="red" /> ):(
                    <FaRegHeart size={24} color='gray'/>
                   )}
                 </div>

                <img
                    src={detail.image}
                    alt={detail.name}
                    className="productImage"
                />
                <div className="productInfo">
                    <h3 className="productName">{detail.name}</h3>
                    <p className="productDescription">{detail.description}</p>
                    <p className="productPrice">₹{detail.price}</p>
                    <button
                        onClick={() => Cart(detail,cart,setCart)}
                        className="productButton"
                    >
                        Add to Cart
                    </button>
                    <Link><button className='productButton'>
                        Buy now
                    </button></Link>
                </div>
            </div>
        </div>
    );
}

export default Productdetails;
