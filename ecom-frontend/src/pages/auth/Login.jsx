import React from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom"
import { useState } from "react";
import axios from "axios"

const Login = ({API_URL}) => {
    const api = axios.create({
    baseURL: "http://localhost:3000/api/v1",
    withCredentials: true
});
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const navigate = useNavigate()
    async function handleLogin(e) {
       try {
         e.preventDefault();
         const data = {
             email: email,
             password:password
         }
         const res = await api.post(`/auth/login`,data,)
         console.log(res)
         if (res.data.success) {
             res.data.data.user.role==="user"?navigate("/shop"):navigate("/admin")
         }
       } catch (error) {
        console.log(error);
        
       }
    }
    return (
        <div className="auth-container">

            {/* Left Section - Authentication */}
            <div className="auth-form-section">

                <h2 className="logo">🛍 ShopSphere</h2>

                <div className="auth-box">

                    {/* Tabs */}
                    <div className="auth-tabs">
                        <button className="active">Login</button>
                        <button >Register</button>
                    </div>

                    {/* Heading */}
                    <h1>Welcome Back</h1>
                    <p className="subtitle">Login to your account</p>

                    {/* Login Form */}
                    <form onSubmit={handleLogin}>

                        <div className="input-group">
                            <input
                                type="email"
                                placeholder="✉ Email address"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                name="email"
                            />
                        </div>

                        <div className="input-group">
                            <input
                                type="password"
                                placeholder="🔒 Password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                name="password"
                            />
                        </div>

                        <button type="submit" className="login-btn">
                            Login
                        </button>

                    </form>

                    <p className="register-text">
                        Don't have an account? <Link to="/register">Register</Link>
                    </p>

                </div>
            </div>

            {/* Right Section - Promotional */}
            <div className="auth-promo-section">

                <div className="promo-content">

                    <div className="shopping-illustration">
                        🛍️
                    </div>

                    <h1>Shop Your<br />Favorite Products</h1>

                    <p>
                        Discover trending products at
                        <br />
                        best prices.
                    </p>

                    <div className="slider-dots">
                        <span className="selected"></span>
                        <span></span>
                        <span></span>
                    </div>

                </div>

            </div>

        </div>
    );
};

export default Login;