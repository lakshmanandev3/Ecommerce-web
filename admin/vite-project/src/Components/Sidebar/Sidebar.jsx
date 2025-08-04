import React from 'react'
import { Link } from 'react-router-dom'
import carticon from "../../assets/cart_icon.png"
import "./Sidebar.css"


const Sidebar = () => {
  return (
    <div className='sidebar'>
        <Link to={'/addproduct'} style={{texDecoration:"none"}}>
        <div className="sidebar-item">
            <img src={carticon} alt="" />
            <p>Add Product</p>
        </div>
        </Link>

         <Link to={'/listproduct'} style={{texDecoration:"none"}}>
        <div className="sidebar-item">
            <img src="prod" alt="" />
            <p>Product List</p>
        </div>
        </Link>
    </div>
  )
}

export default Sidebar