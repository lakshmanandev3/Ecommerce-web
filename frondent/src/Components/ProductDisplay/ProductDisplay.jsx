import React, { useContext } from 'react'
import "./ProductDisplay.css"
import star_icon from "../Assets/star_icon.png"
import star_dull_icon from "../Assets/star_dull_icon.png"
import { ShopContext } from '../../Context/ShopContext'

const ProductDisplay = (props) => {
    const {product}=props
    const {addToCart}=useContext(ShopContext)
  return (
    <div className='productdisplay'>
        <div className="productdisplay-left">
              <div className="productdisplay-img-list">
                   <img src={product.image}  alt="" />
                    <img src={product.image}   alt="" />
                   <img src={product.image}    alt="" />
                   <img src={product.image}   alt="" />
              </div>

              <div className="productdisplay-img">
                     <img  className="productdisplay-main-img" src={product.image}   alt="" />
              </div>
        </div>
        <div className="productdisplay-right">
            <h1>{product.name}</h1>
            <div className="productdisplay-right-stars">
                    <img src={star_icon} alt="" />
                   <img src={star_icon} alt="" />
                   <img src={star_icon} alt="" />
                   <img src={star_icon} alt="" />
                   <img src={star_dull_icon} alt="" />
                   <p>{122}</p>
            </div>
            <div className="productdisplay-right-prices">
                <div className="productdisplay-right-price-old">${product.old_price}</div>
                <div className="productdisplay-right-price-new">${product.old_new}</div>
            </div>
            <div className="productdisplay-right-description">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores, consequatur dolores aliquam animi
                 iste facilis enim optio laborum 
                quasi est omnis perferendis, cupiditate sapiente consectetur modi sint veniam aliquid maxime.
            </div>
            <div className="productdisplay-right-size">
                <h1>Select Size</h1>
                <div className="sizes">
                    <div className="">S</div>
                    <div className="">M</div>
                    <div className="">L</div>
                    <div className="">XL</div>
                    <div className="">XXL</div>
                </div>
            </div>
            <button onClick={()=>{addToCart(product.id)}}>Add to Cart</button>
            <p className='productdisplay-right-category'><span>Category:</span>Women,T-shirt,crop-top</p>
            <p className='productdisplay-right-category'><span>Tags:</span>Modern,Latest</p>

        </div>
    </div>
  )
}

export default ProductDisplay