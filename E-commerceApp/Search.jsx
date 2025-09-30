import React, { createContext, useState } from 'react'

 export const Cont = createContext()

function Search({children}) {
    const [search,setSearch]=useState('')
      const [cart, setCart] = useState([]);
      const[wishlist,setWishlist]=useState([])
    
    
  return (
    <div>
        <Cont.Provider value={{search,setSearch,cart,setCart,wishlist,setWishlist}}>
            {children}
        </Cont.Provider>
    </div>
  )
}

export default Search