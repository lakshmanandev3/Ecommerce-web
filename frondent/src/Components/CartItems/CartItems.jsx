import React, { useContext } from 'react'
import "./CartItems.css"
import { ShopContext } from '../../Context/ShopContext'
import remove_icon from "../Assets/cart_cross_icon.png"


const CartItems = () => {
       const {getTotalCartAmount,all_products,cartItems,addToCart,removeFromCart}=useContext(ShopContext)
   
  return (
  
    <div className='cartitems'>
        <div className="cartitems-format-main">
            <p>Products</p>
            <p>title</p>
            <p>price</p>
            <p>quantity</p>
            <p>total</p>
            <p>removw</p>
        </div>
        <hr/>
       {all_products.map((e)=>{

        if(e.id > 0 && cartItems[e.id]){


          return      <div >
                       <div className="cartitems-format">
                       <img src={e.image} alt="" className='carticon-product-icon'/>
               
                       <p>{e.name}</p>
                       <p>${e.new_price}</p>
                       <div className="all-button">
                       <button onClick={()=>{removeFromCart(e.id)}}>-</button>
                       <button className='cartitems-quantity'>
                        {cartItems[e.id]}</button>
                        <button onClick={()=>{addToCart(e.id)}}>+</button>
                        </div>
                       <p>{e.new_price*cartItems[e.id]}</p>
                       <img src={remove_icon} onClick={()=>{removeFromCart(e.id)}} alt="" />
                       </div>
                       <hr/>
               </div>
        }else{
            return null
        }
       })}

       <div className="cartitems-down">
        <div className="left">
        <div className="cartitems-total">
          <h1> cart total</h1>
        </div>
        <div className="cartitems-total-item">
          <p>subtotal</p>
          <p>${getTotalCartAmount()}</p>
        </div>
        <hr/>
        <div className="cartitems-total-item">
          <p>shipping fee</p>
          <p>free</p>
        </div>
          <hr/>
          <div className="cartitems-total-item">
            <h3>total</h3>
            <h3>{getTotalCartAmount()}</h3>
          </div>
       <button className='checkout'>Proceed to checkout</button>
          </div>
          {/* </div> */}
          <div className="right">
          <div className="promocode">
        <p>Enter It Here</p>
        <input type='text' placeholder='promocode'/>
        <button type='submit' className="check-btn">submit</button>
       </div>
       </div>
       </div>
       
    </div>
    
  )
}

export default CartItems