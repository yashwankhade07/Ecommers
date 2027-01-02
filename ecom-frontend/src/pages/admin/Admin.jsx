import React, { useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Admin.css";

const Admin = ({ API_URL }) => {

    const [menuOpen, setMenuOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    const api = axios.create({
        baseURL: API_URL || import.meta.env.VITE_API_URL || "http://localhost:3000/api/v1",
        withCredentials: true
    });

    const handleLogout = async () => {
        try {
            await api.post("/auth/logout");
        } catch (error) {
            console.error("Logout failed:", error);
        } finally {
            setMenuOpen(false);
            navigate("/login");
        }
    };

    const pageTitles = {
        "/admin": "Dashboard",
        "/admin/products": "Products",
        "/admin/orders": "Orders",
        "/admin/users": "Users",
        "/admin/categories": "Categories",
        "/admin/profile": "My Profile"
    };

    const currentTitle = pageTitles[location.pathname] || "Admin Panel";

    return (
        <div className="admin-container">

            {/* Sidebar */}
            <aside className={`admin-sidebar ${menuOpen ? "show-sidebar" : ""}`}>

                <h2 className="admin-logo">ShopSphere</h2>

                <p className="sidebar-heading">MAIN MENU</p>

                <nav className="admin-nav">

                    <NavLink to="/admin" end onClick={() => setMenuOpen(false)}>
                        <i className="fa-solid fa-house"></i> Dashboard
                    </NavLink>

                    <NavLink to="/admin/products" onClick={() => setMenuOpen(false)}>
                        <i className="fa-solid fa-box-open"></i> Products
                    </NavLink>

                    <NavLink to="/admin/orders" onClick={() => setMenuOpen(false)}>
                        <i className="fa-solid fa-cart-shopping"></i> Orders
                    </NavLink>

                    <NavLink to="/admin/users" onClick={() => setMenuOpen(false)}>
                        <i className="fa-solid fa-users"></i> Users
                    </NavLink>

                    <NavLink to="/admin/categories" onClick={() => setMenuOpen(false)}>
                        <i className="fa-solid fa-folder"></i> Categories
                    </NavLink>

                </nav>

                <div className="sidebar-bottom">
                    <button onClick={handleLogout}>
                        Logout
                    </button>
                </div>

            </aside>


            {/* Mobile Overlay */}
            {menuOpen && (
                <div
                    className="sidebar-overlay"
                    onClick={() => setMenuOpen(false)}
                />
            )}


            {/* Main Content */}
            <main className="admin-main">

                <header className="admin-header">

                    <div className="header-left">

                        <button
                            className="menu-toggle"
                            onClick={() => setMenuOpen(!menuOpen)}
                        >
                            ☰
                        </button>

                        <div>
                            <h1>{currentTitle}</h1>
                            <p>Welcome back, Admin!</p>
                        </div>

                    </div>

                    <NavLink to="/admin/profile" className="admin-profile" style={{ textDecoration: "none", color: "inherit"}}>

                    <i className="fa-solid fa-circle-user" style={{ fontSize: "2vw" }}></i>

                </NavLink>

            </header>


            {/* Child pages render here */}
            <div className="admin-content">
                <Outlet />
            </div>

        </main>

        </div >
    );
};

export default Admin;
