import React, { useState } from 'react'
import "./AddProduct.css"
import Axios from "axios"

const Addproduct = () => {
    
    const [image,setimage]=useState(null);
    console.log(image);
    
    const [responseData ,setResponseData]=useState(null)
   
    const [productDetails,setProductDetails]=useState({
        name:"",
        image:image,
        category:"women",
        new_price:"",
        old_price:""
    })
    // console.log(responseData);
    
    const changeHandler=(e)=>{
        setProductDetails((prev)=>({...prev,[e.target.name]:e.target.value}))
    }

// const imageHandler=(e)=>{
//     const file=e.target.files[0]
//     setimage(file)
//     console.log(image);
    
// }   
    const Addproduct= async ()=>{
        // let Dataimage;
        // let product=productDetails;
        // const file=e.target.files[0]
        try{
        let formData= new FormData();
        formData.append("file",image);

        // await Axios.post("http://localhost:4000/upload",formData).then((res)=>{setResponseData(res)})
        //  await console.log(responseData);
        
        
         await Axios.post("http://localhost:4000/upload", formData, {
          headers: {"Content-Type": "multipart/form-data",}
          })
          .then((res) => setResponseData(res))
          console.log(responseData);


         await Axios.post("http://localhost:4000/addproduct",productDetails).then((res)=>{
            console.log(res);
            res.data.ok ?alert("failed"):alert("Product added")
          })
        }catch(err){
            console.log(err.message);
            
        }
          setProductDetails({
        name:"",
        image:"",
        category:"women",
        new_price:"",
        old_price:""
    })
      console.log(productDetails);
     }

  return (
    <div className='addproduct'>
        <div className="addproduct-itemfield-1">
            <p>Product title</p>
            <input value={productDetails.name} onChange={changeHandler} type='text' name='name' placeholder='name'/>
        </div>
        <div className="addproduct-price">
            <div className="addproduct-itemfield">
                <p>Price</p>
                <input value={productDetails.old_price} onChange={changeHandler} type='text' name='old_price' placeholder='Type here'/>
            </div>
               <div className="addproduct-itemfield">
                <p> Offer Price</p>
                <input value={productDetails.new_price} onChange={changeHandler} type='text' name='new_price' placeholder='Type here'/>
            </div>
        </div>
        <div className="addproduct-itemfield">
            <p>Product Category</p>
            <select value={productDetails.category} onChange={changeHandler} name='category' className='addproduct-selector'>
                <option value="women">Women</option>
                <option value="men">Men</option>
                <option value="kid">Kids</option>

            </select>
        </div>
        <div className="addproduct-itemfield">
            <label htmlFor='file-input'>
                <img src={image?URL.createObjectURL(image):null} alt="" />
            </label>
            <input onChange={(e)=>{setimage(e.target.files[0])}}  type='file' name='file' id='file-input' hidden/>
        </div>
        <button className='addproduct-btn' onClick={Addproduct}>ADD</button>
    </div>
  )
}

export default Addproduct