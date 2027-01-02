import React, { useEffect, useState } from "react";
import axios from "axios";
import "./AdminProfile.css";

const AdminProfile = ({ API_URL }) => {

    const [admin, setAdmin] = useState({
        name: "",
        username: "",
        email: "",
        phone: "",
        role: ""
    });

    const [formData, setFormData] = useState(admin);

    useEffect(() => {
        const api = axios.create({
            baseURL: API_URL || import.meta.env.VITE_API_URL || "http://localhost:3000/api/v1",
            withCredentials: true
        });

        const fetchProfile = async () => {
            try {
                const res = await api.get("/auth/profile");
                if (res.data?.success && res.data.data) {
                    const data = res.data.data;
                    const mappedAdmin = {
                        name: data.fullName || data.name || data.username || "Administrator",
                        username: data.username || "",
                        email: data.email || "",
                        phone: data.phone || "",
                        role: data.role || "admin"
                    };
                    setAdmin(mappedAdmin);
                    setFormData(mappedAdmin);
                }
            } catch (error) {
                console.error("Failed to fetch admin profile:", error);
            }
        };

        fetchProfile();
    }, [API_URL]);
    const [isEditing, setIsEditing] = useState(false);
    const [showPasswordForm, setShowPasswordForm] = useState(false);

    const [passwordData, setPasswordData] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
    });

    // Handle profile changes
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

        setAdmin(formData);
        setIsEditing(false);

        alert("Admin profile updated successfully!");
    };

    // Cancel editing
    const handleCancelEdit = () => {
        setFormData(admin);
        setIsEditing(false);
    };

    // Handle password changes
    const handlePasswordChange = (e) => {
        const { name, value } = e.target;

        setPasswordData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    // Validate password form (mock only)
    const handleChangePassword = (e) => {
        e.preventDefault();

        const { currentPassword, newPassword, confirmPassword } = passwordData;

        if (!currentPassword || !newPassword || !confirmPassword) {
            alert("Please fill all password fields.");
            return;
        }

        if (newPassword.length < 8) {
            alert("Password must contain at least 8 characters.");
            return;
        }

        if (newPassword !== confirmPassword) {
            alert("New passwords do not match.");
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
        <div className="admin-profile-page">

            {/* Page Heading */}
            {/* <div className="admin-profile-heading">
                <div>
                    <h1>Admin Profile</h1>
                    <p>Manage your administrator account.</p>
                </div>
            </div> */}


            <div className="admin-profile-layout">

                {/* Profile Card */}
                <div className="admin-profile-card">

                    <div className="admin-profile-avatar">
                        {(admin.name || admin.username || "A").charAt(0).toUpperCase()}
                    </div>

                    <h2>{admin.name || admin.username || "Administrator"}</h2>

                    <p>{admin.email}</p>

                    <span className="admin-role-badge">
                        {admin.role}
                    </span>

                    <div className="admin-account-info">
                        <div>
                            <span>Username</span>
                            <strong>{admin.username}</strong>
                        </div>

                        <div>
                            <span>Account Type</span>
                            <strong>Administrator</strong>
                        </div>
                    </div>

                </div>


                {/* Profile Details */}
                <div className="admin-profile-content">

                    <div className="admin-profile-section-header">
                        <div>
                            <h2>Personal Information</h2>
                            <p>Update your administrator information.</p>
                        </div>

                        {!isEditing && (
                            <button
                                className="admin-edit-btn"
                                onClick={() => setIsEditing(true)}
                            >
                                Edit Profile
                            </button>
                        )}
                    </div>


                    <form onSubmit={handleSaveProfile}>

                        <div className="admin-profile-form">

                            <div className="admin-profile-field">
                                <label>Full Name</label>

                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    required
                                />
                            </div>


                            <div className="admin-profile-field">
                                <label>Username</label>

                                <input
                                    type="text"
                                    name="username"
                                    value={formData.username}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    required
                                />
                            </div>


                            <div className="admin-profile-field">
                                <label>Email Address</label>

                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    required
                                />
                            </div>


                            <div className="admin-profile-field">
                                <label>Phone Number</label>

                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                />
                            </div>


                            <div className="admin-profile-field">
                                <label>Administrator Role</label>

                                <input
                                    type="text"
                                    value={admin.role}
                                    disabled
                                />
                            </div>

                        </div>


                        {isEditing && (
                            <div className="admin-profile-actions">

                                <button
                                    type="button"
                                    className="admin-cancel-btn"
                                    onClick={handleCancelEdit}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="admin-save-btn"
                                >
                                    Save Changes
                                </button>

                            </div>
                        )}

                    </form>


                    {/* Security Section */}
                    <div className="admin-security-section">

                        <div className="admin-profile-section-header">
                            <div>
                                <h2>Account Security</h2>
                                <p>Manage your administrator password.</p>
                            </div>

                            <button
                                className="admin-edit-btn"
                                onClick={() =>
                                    setShowPasswordForm(!showPasswordForm)
                                }
                            >
                                {showPasswordForm ? "Close" : "Change Password"}
                            </button>
                        </div>


                        {showPasswordForm && (

                            <form
                                className="admin-password-form"
                                onSubmit={handleChangePassword}
                            >

                                <div className="admin-profile-field">
                                    <label>Current Password</label>

                                    <input
                                        type="password"
                                        name="currentPassword"
                                        value={passwordData.currentPassword}
                                        onChange={handlePasswordChange}
                                        required
                                    />
                                </div>


                                <div className="admin-profile-field">
                                    <label>New Password</label>

                                    <input
                                        type="password"
                                        name="newPassword"
                                        value={passwordData.newPassword}
                                        onChange={handlePasswordChange}
                                        required
                                    />
                                </div>


                                <div className="admin-profile-field">
                                    <label>Confirm New Password</label>

                                    <input
                                        type="password"
                                        name="confirmPassword"
                                        value={passwordData.confirmPassword}
                                        onChange={handlePasswordChange}
                                        required
                                    />
                                </div>


                                <button
                                    type="submit"
                                    className="admin-save-btn"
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

export default AdminProfile;