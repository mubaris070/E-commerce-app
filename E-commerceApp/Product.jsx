import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import styles from "./product.module.css";
import { Cont } from "./Search";
import Cart from "./Cart";
import { useNavigate } from "react-router-dom";

function Product() {
  const [products, setProducts] = useState([]);
  const { search,cart,setCart } = useContext(Cont);
  const nav = useNavigate()

  function stopprop(e){
    e.stopPropagation()
  }  
  
  const isInCart = (id) => {
    return cart.find((item) => item.id === id);
  };



  useEffect(() => {
    axios
      .get("http://localhost:5001/products")
      .then((response) => setProducts(response.data))
      .catch((error) => console.error("Error fetching products:", error));
  }, []);

  return (
    <div className={styles.productContainer}>
      {products
        .filter((producttt) =>
          search.toLowerCase() === ""
            ? producttt
            : producttt.name.toLowerCase().includes(search.toLowerCase())
        )
        .map((product) => (
          <div key={product.id} className={styles.productCard} onClick={()=>{
             nav(`/productdtl/${product.id}`)}
          }>
            <img
              src={product.image}
              alt={product.name}
              className={styles.productImage}
            />
            <div className={styles.productInfo}>
              <h3 className={styles.productName}>{product.name}</h3>
              <p className={styles.productDescription}>{product.description}</p>
              <p className={styles.productPrice}>₹{product.price}</p>

               {isInCart(product.id) ? (
                <button
                  onClick={(e) => {
                    stopprop(e);
                    nav("/cart"); 
                  }}
                  className={styles.productButton}
                >
                  Go to Cart
                </button>
              ):(
              <button onClick={(e)=>{ 
                stopprop(e)
                Cart(product,cart,setCart)
                }} className={styles.productButton}>Add to Cart</button>
              )}
            </div>
          </div>
        ))}
    </div>


     
  );
}

export default Product;
