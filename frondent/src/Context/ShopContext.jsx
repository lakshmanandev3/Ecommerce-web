import React, { createContext, useEffect, useState } from 'react'
import all_products from "../Components/Assets/all_product"
import Axios from 'axios'


export const ShopContext=createContext(null)


  const getDefaultCart=()=>{
      
      let cart={};
        for (let i= 0; i < 300+1; i++) {
             cart[i]=0;
        }
        return cart
    }
    
    

const ShopContextProvider=(props)=>{
   
    const [cartItems,setCartItems]=useState(getDefaultCart())
    // const [all_products,setAll_Products]=useState([])    
    const addToCart=(itemId)=>{
         setCartItems((prev)=>({...prev,[itemId]:(prev[itemId] || 0)+1}))
    }

    // useEffect(()=>{
    //         Axios("http://localhost:4000/allproduct")
    //         .then((res)=>setAll_Products(res.data))
    // },[])
    

    const removeFromCart=(itemId)=>{
        setCartItems((prev)=>({...prev,[itemId]:prev[itemId]-1}))
    }
    const getTotalCartAmount=()=>{
        let totalAmount=0
        for( const item in cartItems){                  
            if(cartItems[item]>0){
                
                let itemInfo=all_products.find((product)=>product.id===Number(item))
                totalAmount+=itemInfo.new_price*cartItems[item];
            }
        }
        return totalAmount;
    }


    const getTotalCartItems=()=>{
        let totalItem=0;
        for(const item in cartItems){
            if(cartItems[item]>0){
                totalItem+=cartItems[item];
            }
        }
        return totalItem
    }    
    const contextValue = { getTotalCartAmount,getTotalCartItems, all_products ,cartItems,addToCart,removeFromCart}; 

    return(
        <ShopContext.Provider value={contextValue}>
            {props.children}
        </ShopContext.Provider>
    )
}
export default ShopContextProvider