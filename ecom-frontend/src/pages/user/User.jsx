import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../../components/Navbar";
import "./User.css";

const User = () => {
    return (
        <div className="customer-page">

            <Navbar />

            <main>
                <Outlet />
            </main>

            <footer className="customer-footer">
                <h3>ShopMart</h3>
                <p>Quality products. Better prices.</p>
                <p>© 2026 ShopMart. All rights reserved.</p>
            </footer>

        </div>
    );
};

export default User;