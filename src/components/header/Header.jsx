import React from 'react'
import "./Header.css"
import { Link } from 'react-router-dom'
import { PiShoppingCartThin } from "react-icons/pi";
import { FcLike } from "react-icons/fc";
import { MdOutlineAccountCircle } from "react-icons/md";
import { FiSearch } from "react-icons/fi";


const Header = () => {
  return (
    <div className="navbar">
      <div className="navbar-left">
        <div className="logo">cyber</div>
        <div className="search-box">
          <span className="icon"><FiSearch /></span>
          <input type="text" placeholder="Search" />
        </div>
      </div>

      <div className="navbar-center">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact Us</Link>
        <Link to="/blog">Blog</Link>
      </div>

      <div className="navbar-right">
       
        <Link to="/like">
         <span className="icon"><FcLike /></span>
        </Link>
        
        <Link to="/card">
        <span className="icon"><PiShoppingCartThin /></span>
        </Link>

       <Link to="/accoaunt">
        <span className="icon"><MdOutlineAccountCircle /></span>
       </Link>
      </div>
    </div>
  )
}

export default Header