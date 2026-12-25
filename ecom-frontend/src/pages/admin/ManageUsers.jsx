import React, { useState } from "react";
import "./ManageUsers.css";

const ManageUsers = () => {

    const [users, setUsers] = useState([
        {
            _id: "USR001",
            username: "rahul123",
            name: "Rahul Sharma",
            email: "rahul@gmail.com",
            role: "user",
            isActive: true,
            joined: "20 Dec 2026"
        },
        {
            _id: "USR002",
            username: "amit456",
            name: "Amit Patil",
            email: "amit@gmail.com",
            role: "user",
            isActive: true,
            joined: "18 Dec 2026"
        },
        {
            _id: "USR003",
            username: "priya789",
            name: "Priya Singh",
            email: "priya@gmail.com",
            role: "user",
            isActive: false,
            joined: "15 Dec 2026"
        },
        {
            _id: "USR004",
            username: "rohit123",
            name: "Rohit Kumar",
            email: "rohit@gmail.com",
            role: "user",
            isActive: true,
            joined: "12 Dec 2026"
        }
    ]);

    const [search, setSearch] = useState("");
    const [filterStatus, setFilterStatus] = useState("All");
    const [selectedUser, setSelectedUser] = useState(null);

    // Search and Filter
    const filteredUsers = users.filter((user) => {

        const matchesSearch =
            user.username.toLowerCase().includes(search.toLowerCase()) ||
            user.name.toLowerCase().includes(search.toLowerCase()) ||
            user.email.toLowerCase().includes(search.toLowerCase());

        const matchesStatus =
            filterStatus === "All" ||
            (filterStatus === "Active" && user.isActive) ||
            (filterStatus === "Inactive" && !user.isActive);

        return matchesSearch && matchesStatus;
    });

    // Activate / Deactivate User
    const handleToggleStatus = (id) => {

        setUsers(users.map((user) =>
            user._id === id
                ? { ...user, isActive: !user.isActive }
                : user
        ));

        if (selectedUser?._id === id) {
            setSelectedUser({
                ...selectedUser,
                isActive: !selectedUser.isActive
            });
        }
    };

    // Delete User
    const handleDelete = (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this user?"
        );

        if (!confirmDelete) return;

        setUsers(users.filter((user) => user._id !== id));

        setSelectedUser(null);
    };

    return (

        <div className="manage-users">

            {/* Header */}
            <div className="users-header">

                <div>
                    {/* <h1>Users</h1>
                    <p>Manage registered customers</p> */}
                </div>

            </div>


            {/* Statistics */}
            <div className="users-stats">

                <div className="user-stat-card">
                    <p>Total Users</p>
                    <h2>{users.length}</h2>
                </div>

                <div className="user-stat-card">
                    <p>Active Users</p>
                    <h2>
                        {users.filter(user => user.isActive).length}
                    </h2>
                </div>

                <div className="user-stat-card">
                    <p>Inactive Users</p>
                    <h2>
                        {users.filter(user => !user.isActive).length}
                    </h2>
                </div>

            </div>


            {/* Search and Filter */}
            <div className="users-controls">

                <input
                    type="text"
                    placeholder="Search username, name or email..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                >
                    <option value="All">All Users</option>
                    <option value="Active">Active Users</option>
                    <option value="Inactive">Inactive Users</option>
                </select>

            </div>


            {/* Users Table */}
            <div className="users-table-container">

                <table className="users-table">

                    <thead>
                        <tr>
                            <th>User ID</th>
                            <th>Username</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Status</th>
                            <th>Joined</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        {filteredUsers.map((user) => (

                            <tr key={user._id}>

                                <td>{user._id}</td>

                                <td>{user.username}</td>

                                <td>{user.email}</td>

                                <td>{user.role}</td>

                                <td>
                                    <span className={
                                        user.isActive
                                            ? "user-active"
                                            : "user-inactive"
                                    }>
                                        {user.isActive ? "Active" : "Inactive"}
                                    </span>
                                </td>

                                <td>{user.joined}</td>

                                <td className="user-actions">

                                    <button
                                        className="view-user-btn"
                                        onClick={() => setSelectedUser(user)}
                                    >
                                        View
                                    </button>

                                    <button
                                        className="toggle-user-btn"
                                        onClick={() => handleToggleStatus(user._id)}
                                    >
                                        {user.isActive ? "Deactivate" : "Activate"}
                                    </button>

                                    <button
                                        className="delete-user-btn"
                                        onClick={() => handleDelete(user._id)}
                                    >
                                        Delete
                                    </button>

                                </td>

                            </tr>

                        ))}

                        {filteredUsers.length === 0 && (
                            <tr>
                                <td colSpan="7" className="no-users">
                                    No users found.
                                </td>
                            </tr>
                        )}

                    </tbody>

                </table>

            </div>


            {/* User Details Modal */}
            {selectedUser && (

                <div className="user-modal-overlay">

                    <div className="user-modal">

                        <div className="user-modal-header">

                            <h2>User Details</h2>

                            <button
                                onClick={() => setSelectedUser(null)}
                            >
                                ✕
                            </button>

                        </div>

                        <div className="user-details">

                            <p>
                                <strong>User ID:</strong>
                                {selectedUser._id}
                            </p>

                            <p>
                                <strong>Username:</strong>
                                {selectedUser.username}
                            </p>

                            <p>
                                <strong>Name:</strong>
                                {selectedUser.name}
                            </p>

                            <p>
                                <strong>Email:</strong>
                                {selectedUser.email}
                            </p>

                            <p>
                                <strong>Role:</strong>
                                {selectedUser.role}
                            </p>

                            <p>
                                <strong>Status:</strong>
                                {selectedUser.isActive ? "Active" : "Inactive"}
                            </p>

                            <p>
                                <strong>Joined:</strong>
                                {selectedUser.joined}
                            </p>

                        </div>

                        <div className="user-modal-actions">

                            <button
                                className="close-user-btn"
                                onClick={() => setSelectedUser(null)}
                            >
                                Close
                            </button>

                        </div>

                    </div>

                </div>

            )}

        </div>
    );
};

export default ManageUsers;