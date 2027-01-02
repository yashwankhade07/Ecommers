import React, { useState } from "react";
import "./Register.css";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import axios from "axios";
const Register = ({API_URL}) => {
    const api = axios.create({
        baseURL: API_URL || "http://localhost:3000/api/v1",
        withCredentials: true
    });
    const navigate = useNavigate()
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [role, setRole] = useState("user")
    async function handleRegisteration(e) {
        try {
            e.preventDefault()
            if (password !== confirmPassword) {
                console.error("password confirmation failed!");
                return
                
            }
            const data = {
                username,
                email,
                password,
                role
            }
            const res = await api.post(`/auth/register`, data)
            console.log(res);
            if (res.data.success) {
                res.data.data.user.role === "user"? navigate("/shop"):navigate("/admin")
            }
        } catch (error) {
            console.log(error);
            
        }
        
    }
    return (
        <div className="auth-container">

            {/* Left Section */}
            <div className="auth-form-section">

                <h2 className="logo">🛍 ShopSphere</h2>

                <div className="auth-box">

                    {/* Tabs */}
                    <div className="auth-tabs">
                        <button>Login</button>
                        <button className="active">Register</button>
                    </div>

                    {/* Heading */}
                    <h1>Create Account</h1>
                    <p className="subtitle">
                        Register to start shopping with us
                    </p>

                    {/* Registration Form */}
                    <form onSubmit={handleRegisteration}>

                        <div className="input-group">
                            <input
                                type="text"
                                placeholder="Username"
                                required
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                            />
                        </div>

                        <div className="input-group">
                            <input
                                type="email"
                                placeholder="Email address"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>

                        <div className="input-group">
                            <input
                                type="password"
                                placeholder="Password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>

                        <div className="input-group">
                            <input
                                type="password"
                                placeholder="Confirm Password"
                                required
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                            />
                        </div>

                        <div className="role-toggle">
                            <button
                                type="button"
                                className={role === "user" ? "active" : ""}
                                onClick={() => setRole("user")}
                            >
                                User
                            </button>
                            <button
                                type="button"
                                className={role === "admin" ? "active" : ""}
                                onClick={() => setRole("admin")}
                            >
                                Admin
                            </button>
                        </div>

                        <button type="submit" className="login-btn">
                            {role === "admin" ? "Create Admin Account" : "Create Account"}
                        </button>

                    </form>

                    <p className="register-text">
                        Already have an account? <Link to="/login">Login</Link>
                    </p>

                </div>
            </div>

            {/* Right Promotional Section */}
            <div className="auth-promo-section">

                <div className="promo-content">

                    <div className="shopping-illustration">
                        🛍️
                    </div>

                    <h1>
                        Join ShopSphere<br />
                        Today!
                    </h1>

                    <p>
                        Create your account and discover
                        <br />
                        amazing products at great prices.
                    </p>

                    <div className="slider-dots">
                        <span></span>
                        <span className="selected"></span>
                        <span></span>
                    </div>

                </div>

            </div>

        </div>
    );
};

export default Register;