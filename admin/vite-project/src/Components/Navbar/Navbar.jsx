import React from 'react'
import "./Navbar.css"
import navlogo from "../../assets/logo_big.png"
import navProfile from "../../assets/Laksh.jpg"

const  Navbar = () => {
  return (
    <div className='navbar'>
      <div className='left'>
        <img src={navlogo} alt="" className='nav-logo'/>
        <div className='letter'>
        <h2>SHOPPER</h2>
        <div>Admin Panel</div>
        </div>
      </div>
        <img src={navProfile} className="nav-profile" alt="" />
    </div>
    
  )
}

export default  Navbar