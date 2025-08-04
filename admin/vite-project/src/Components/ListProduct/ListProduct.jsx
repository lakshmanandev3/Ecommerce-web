import React, { useEffect } from 'react'
import "./ListProduct.css"
import { useState } from 'react'
import Axios from 'axios'
import removeicon from "../../assets/cart_cross_icon.png"
const ListProduct = () => {

  const [allproducts,setAllProducts]=useState([]);

  const fetchInfo= async()=>{
    await Axios("http://localhost:4000/allproduct").then((res)=>{setAllProducts(res.data)})
  }

  useEffect(()=>{
    fetchInfo()
  },[])

  const removeproduct= async(id)=>{
   try{
    await Axios.delete(`http://localhost:4000/removeproduct/${id}`)
    .then((res)=>{console.log(res,"success");
    })}
    catch(err){
      console.log(err.message);
      
    }

  }
  return (
    <div className='listproduct'>
      <h1>All product list</h1>
      <div className='listproduct-format-main'>
        <p>Product</p>
        <p>title</p>
        <p>old_price</p>
        <p>new_price</p>
        <p>category</p>
        <p>remove</p>
      </div>
      <div className="listproduct-allproduct">
          <hr/>
          {allproducts.map((product,index)=>{
                   return  <div key={index} className="listproduct-format-main">
                          <img src={product.image} alt="" className="listproduct-product_icon" />
                   <p>{product.name}</p>
                   <p>${product.old_price}</p>
                   <p>${product.new_price}</p>
                  <p>{product.category}</p>
                  <img onClick={()=> removeproduct(product._id)} src={removeicon} alt="" />

                   </div>
          })}
      </div>
    </div>
  )
}

export default ListProduct