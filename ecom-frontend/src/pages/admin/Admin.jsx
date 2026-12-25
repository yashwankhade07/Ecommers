import React, { useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import "./Admin.css";

const Admin = () => {

    const [menuOpen, setMenuOpen] = useState(false);
    const location = useLocation();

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

                <h2 className="admin-logo">ShopMart</h2>

                <p className="sidebar-heading">MAIN MENU</p>

                <nav className="admin-nav">

                    <NavLink to="/admin" end onClick={() => setMenuOpen(false)}>
                        📊 Dashboard
                    </NavLink>

                    <NavLink to="/admin/products" onClick={() => setMenuOpen(false)}>
                        📦 Products
                    </NavLink>

                    <NavLink to="/admin/orders" onClick={() => setMenuOpen(false)}>
                        🛒 Orders
                    </NavLink>

                    <NavLink to="/admin/users" onClick={() => setMenuOpen(false)}>
                        👥 Users
                    </NavLink>

                    <NavLink to="/admin/categories" onClick={() => setMenuOpen(false)}>
                        📁 Categories
                    </NavLink>

                </nav>

                <div className="sidebar-bottom">
                    <button onClick={() => setMenuOpen(false)}>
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

                    <NavLink to="/admin/profile" className="admin-profile">

                        <span>👤</span>

                        <div>
                            <h4>Administrator</h4>
                            <p>Admin</p>
                        </div>

                    </NavLink>

                </header>


                {/* Child pages render here */}
                <div className="admin-content">
                    <Outlet />
                </div>

            </main>

        </div>
    );
};

export default Admin;
