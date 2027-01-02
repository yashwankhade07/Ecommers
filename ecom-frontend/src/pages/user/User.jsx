import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../../components/Navbar";
import "./User.css";

const User = ({API_URL}) => {
    return (
        <div className="customer-page">

            <Navbar API_URL={API_URL}/>

            <main>
                <Outlet />
            </main>

            <footer className="customer-footer">
                <h3>ShopSphere</h3>
                <p>Quality products. Better prices.</p>
                <p>© 2026 ShopSphere. All rights reserved.</p>
            </footer>

        </div>
    );
};

export default User;