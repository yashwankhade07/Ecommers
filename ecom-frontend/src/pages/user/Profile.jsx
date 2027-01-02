import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Profile.css";

const Profile = ({ API_URL }) => {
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
            navigate("/login");
        }
    };

    const [user, setUser] = useState({
        username: "",
        fullName: "",
        email: "",
        phone: "",
        address: ""
    });

    const [formData, setFormData] = useState(user);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await api.get("/auth/profile");
                if (res.data?.success && res.data.data) {
                    const data = res.data.data;
                    const mappedUser = {
                        username: data.username || "",
                        fullName: data.fullName || data.username || "",
                        email: data.email || "",
                        phone: data.phone || "",
                        address: data.address || ""
                    };
                    setUser(mappedUser);
                    setFormData(mappedUser);
                }
            } catch (error) {
                console.error("Failed to fetch profile:", error);
            }
        };

        fetchProfile();
    }, []);

    const [isEditing, setIsEditing] = useState(false);
    const [showPasswordForm, setShowPasswordForm] = useState(false);

    const [passwordData, setPasswordData] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
    });

    // Handle profile input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    // Save profile
    const handleSaveProfile = (e) => {
        e.preventDefault();

        setUser(formData);
        setIsEditing(false);

        alert("Profile updated successfully!");
    };

    // Cancel editing
    const handleCancelEdit = () => {
        setFormData(user);
        setIsEditing(false);
    };

    // Handle password input changes
    const handlePasswordChange = (e) => {
        const { name, value } = e.target;

        setPasswordData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    // Change password (temporary frontend validation)
    const handleChangePassword = (e) => {
        e.preventDefault();

        if (
            !passwordData.currentPassword ||
            !passwordData.newPassword ||
            !passwordData.confirmPassword
        ) {
            alert("Please fill all password fields.");
            return;
        }

        if (passwordData.newPassword.length < 8) {
            alert("New password must contain at least 8 characters.");
            return;
        }

        if (passwordData.newPassword !== passwordData.confirmPassword) {
            alert("New password and confirm password do not match.");
            return;
        }

        alert("Password change request submitted!");

        setPasswordData({
            currentPassword: "",
            newPassword: "",
            confirmPassword: ""
        });

        setShowPasswordForm(false);
    };

    return (
        <div className="profile-page">

            {/* Heading */}
            <div className="profile-heading">
                <h1>My Profile</h1>
                <p>Manage your personal information and account settings.</p>
            </div>


            <div className="profile-layout">

                {/* Profile Sidebar */}
                <div className="profile-sidebar">

                    <div className="profile-avatar">
                        {(user.fullName || user.username || "U").charAt(0).toUpperCase()}
                    </div>

                    <h2>{user.fullName || user.username || "User"}</h2>

                    <p>{user.email}</p>

                    <div className="profile-account-label">
                        CUSTOMER ACCOUNT
                    </div>

                    <button
                        type="button"
                        className="logout-profile-btn"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>

                </div>


                {/* Profile Details */}
                <div className="profile-content">

                    <div className="profile-section-header">

                        <div>
                            <h2>Personal Information</h2>
                            <p>Update your personal account details.</p>
                        </div>

                        {!isEditing && (
                            <button
                                className="edit-profile-btn"
                                onClick={() => setIsEditing(true)}
                            >
                                Edit Profile
                            </button>
                        )}

                    </div>


                    <form onSubmit={handleSaveProfile}>

                        <div className="profile-form-grid">

                            <div className="profile-field">
                                <label>Username</label>

                                <input
                                    type="text"
                                    name="username"
                                    value={formData.username}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                />
                            </div>


                            <div className="profile-field">
                                <label>Full Name</label>

                                <input
                                    type="text"
                                    name="fullName"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                />
                            </div>


                            <div className="profile-field">
                                <label>Email Address</label>

                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                />
                            </div>


                            <div className="profile-field">
                                <label>Phone Number</label>

                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                />
                            </div>


                            <div className="profile-field full-width">
                                <label>Address</label>

                                <textarea
                                    name="address"
                                    value={formData.address}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    rows="3"
                                />
                            </div>

                        </div>


                        {isEditing && (

                            <div className="profile-form-actions">

                                <button
                                    type="button"
                                    className="cancel-edit-btn"
                                    onClick={handleCancelEdit}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="save-profile-btn"
                                >
                                    Save Changes
                                </button>

                            </div>

                        )}

                    </form>


                    {/* Password Section */}
                    <div className="password-section">

                        <div className="profile-section-header">

                            <div>
                                <h2>Security</h2>
                                <p>Manage your account password.</p>
                            </div>

                            <button
                                className="edit-profile-btn"
                                onClick={() =>
                                    setShowPasswordForm(!showPasswordForm)
                                }
                            >
                                {showPasswordForm ? "Close" : "Change Password"}
                            </button>

                        </div>


                        {showPasswordForm && (

                            <form
                                className="password-form"
                                onSubmit={handleChangePassword}
                            >

                                <div className="profile-field">
                                    <label>Current Password</label>

                                    <input
                                        type="password"
                                        name="currentPassword"
                                        value={passwordData.currentPassword}
                                        onChange={handlePasswordChange}
                                        placeholder="Enter current password"
                                    />
                                </div>


                                <div className="profile-field">
                                    <label>New Password</label>

                                    <input
                                        type="password"
                                        name="newPassword"
                                        value={passwordData.newPassword}
                                        onChange={handlePasswordChange}
                                        placeholder="Enter new password"
                                    />
                                </div>


                                <div className="profile-field">
                                    <label>Confirm New Password</label>

                                    <input
                                        type="password"
                                        name="confirmPassword"
                                        value={passwordData.confirmPassword}
                                        onChange={handlePasswordChange}
                                        placeholder="Confirm new password"
                                    />
                                </div>


                                <button
                                    type="submit"
                                    className="save-profile-btn"
                                >
                                    Update Password
                                </button>

                            </form>

                        )}

                    </div>

                </div>

            </div>

        </div>
    );
};

export default Profile;