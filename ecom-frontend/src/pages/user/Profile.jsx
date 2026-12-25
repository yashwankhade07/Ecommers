import React, { useState } from "react";
import "./Profile.css";

const Profile = () => {

    const [user, setUser] = useState({
        username: "yash123",
        fullName: "Yash Wankhade",
        email: "yash@example.com",
        phone: "9876543210",
        address: "Amravati, Maharashtra, India"
    });

    const [formData, setFormData] = useState(user);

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
                        {user.fullName.charAt(0).toUpperCase()}
                    </div>

                    <h2>{user.fullName}</h2>

                    <p>{user.email}</p>

                    <div className="profile-account-label">
                        CUSTOMER ACCOUNT
                    </div>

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