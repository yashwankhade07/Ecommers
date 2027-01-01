import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
    return (
        <nav className="navbar">

            {/* Logo */}
            <div className="navbar-logo">
                <Link to="/shop">
                    ShopMart
                </Link>
            </div>

            {/* Navigation Links */}
            <div className="navbar-links">
                <Link to="/shop">Home</Link>
                <Link to="/shop/products">Products</Link>
                <Link to="/shop/orders">My Orders</Link>
            </div>

            {/* Search */}
            <div className="navbar-search">
                <input
                    type="text"
                    placeholder="Search products..."
                />
                <button>Search</button>
            </div>

            {/* Actions */}
            <div className="navbar-actions">
                <Link to="/shop/cart" className="cart-link">
                    {/* 🛒 Cart */}
                    <i class="fa-solid fa-cart-shopping" style={{fontSize: "2vw"}}></i>
                </Link>

                <Link to="/shop/profile" className="profile-link">
                    {/* 👤 Profile */}
                    <i class="fa-solid fa-user" style={{fontSize: "2vw"}}></i> 
                </Link>
            </div>

        </nav>
    );
};

export default Navbar;