import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import axios from "axios";

const Navbar = ({ API_URL }) => {
    const api = axios.create({
        baseURL: "http://localhost:3000/api/v1",
        withCredentials: true
    });
    const getUser = async () => {
        const user = await api.get(`/auth/profile`)
        console.log(user);
        if (user.data.data.role !== "user") {
            console.error("Unathorized")
            return 
        }
        
        

    }
    return (
        <nav className="navbar">

            {/* Logo */}
            <div className="navbar-logo">
                <Link to="/shop">
                    ShopSphere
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
                    <i className="fa-solid fa-cart-shopping" style={{ fontSize: "2vw" }}></i>
                </Link>

                <Link to="/shop/profile" className="profile-link" onClick={getUser}>
                    {/* 👤 Profile */}
                    <i className="fa-solid fa-user" style={{ fontSize: "2vw" }}></i>
                </Link>
            </div>

        </nav>
    );
};

export default Navbar;