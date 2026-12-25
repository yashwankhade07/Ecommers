import React, { useState } from "react";
import "./ManageOrders.css";

const ManageOrders = () => {

    const [orders, setOrders] = useState([
        {
            _id: "ORD001",
            customer: "Rahul Sharma",
            email: "rahul@gmail.com",
            products: "Wireless Headphones",
            amount: 1999,
            paymentMethod: "Online",
            paymentStatus: "Paid",
            status: "Delivered",
            date: "24 Dec 2026"
        },
        {
            _id: "ORD002",
            customer: "Amit Patil",
            email: "amit@gmail.com",
            products: "Smart Watch",
            amount: 2499,
            paymentMethod: "COD",
            paymentStatus: "Pending",
            status: "Processing",
            date: "24 Dec 2026"
        },
        {
            _id: "ORD003",
            customer: "Priya Singh",
            email: "priya@gmail.com",
            products: "Running Shoes",
            amount: 1599,
            paymentMethod: "Online",
            paymentStatus: "Paid",
            status: "Shipped",
            date: "23 Dec 2026"
        },
        {
            _id: "ORD004",
            customer: "Rohit Kumar",
            email: "rohit@gmail.com",
            products: "Backpack",
            amount: 999,
            paymentMethod: "COD",
            paymentStatus: "Pending",
            status: "Cancelled",
            date: "22 Dec 2026"
        }
    ]);

    const [search, setSearch] = useState("");
    const [filterStatus, setFilterStatus] = useState("All");
    const [selectedOrder, setSelectedOrder] = useState(null);

    // Search and Filter
    const filteredOrders = orders.filter((order) => {

        const matchesSearch =
            order._id.toLowerCase().includes(search.toLowerCase()) ||
            order.customer.toLowerCase().includes(search.toLowerCase());

        const matchesStatus =
            filterStatus === "All" ||
            order.status === filterStatus;

        return matchesSearch && matchesStatus;
    });

    // Change Order Status
    const handleStatusChange = (id, newStatus) => {

        setOrders(orders.map((order) =>
            order._id === id
                ? { ...order, status: newStatus }
                : order
        ));

    };

    // Cancel Order
    const handleCancel = (id) => {

        const confirmCancel = window.confirm(
            "Are you sure you want to cancel this order?"
        );

        if (!confirmCancel) return;

        handleStatusChange(id, "Cancelled");

        setSelectedOrder(null);
    };

    return (

        <div className="manage-orders">

            {/* Header */}
            <div className="orders-page-header">

                <div>
                    {/* <h1>Orders</h1>
                    <p>Manage and track customer orders</p> */}
                </div>

            </div>


            {/* Statistics */}
            <div className="order-stats">

                <div className="order-stat-card">
                    <p>Total Orders</p>
                    <h2>{orders.length}</h2>
                </div>

                <div className="order-stat-card">
                    <p>Processing</p>
                    <h2>
                        {orders.filter(o => o.status === "Processing").length}
                    </h2>
                </div>

                <div className="order-stat-card">
                    <p>Shipped</p>
                    <h2>
                        {orders.filter(o => o.status === "Shipped").length}
                    </h2>
                </div>

                <div className="order-stat-card">
                    <p>Delivered</p>
                    <h2>
                        {orders.filter(o => o.status === "Delivered").length}
                    </h2>
                </div>

            </div>


            {/* Search and Filter */}
            <div className="orders-controls">

                <input
                    type="text"
                    placeholder="Search by Order ID or Customer..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                >
                    <option value="All">All Orders</option>
                    <option value="Processing">Processing</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                </select>

            </div>


            {/* Orders Table */}
            <div className="orders-table-container">

                <table className="orders-table">

                    <thead>
                        <tr>
                            <th>Order ID</th>
                            <th>Customer</th>
                            <th>Products</th>
                            <th>Amount</th>
                            <th>Payment</th>
                            <th>Status</th>
                            <th>Date</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>

                        {filteredOrders.map((order) => (

                            <tr key={order._id}>

                                <td>{order._id}</td>

                                <td>
                                    <div className="order-customer">
                                        <strong>{order.customer}</strong>
                                        <small>{order.email}</small>
                                    </div>
                                </td>

                                <td>{order.products}</td>

                                <td>₹{order.amount}</td>

                                <td>
                                    <span className={`payment-status ${order.paymentStatus.toLowerCase()}`}>
                                        {order.paymentStatus}
                                    </span>
                                </td>

                                <td>
                                    <span className={`order-badge ${order.status.toLowerCase()}`}>
                                        {order.status}
                                    </span>
                                </td>

                                <td>{order.date}</td>

                                <td>
                                    <button
                                        className="view-order-btn"
                                        onClick={() => setSelectedOrder(order)}
                                    >
                                        View
                                    </button>
                                </td>

                            </tr>

                        ))}

                        {filteredOrders.length === 0 && (
                            <tr>
                                <td colSpan="8" className="no-orders">
                                    No orders found.
                                </td>
                            </tr>
                        )}

                    </tbody>

                </table>

            </div>


            {/* Order Details Modal */}
            {selectedOrder && (

                <div className="order-modal-overlay">

                    <div className="order-modal">

                        <div className="order-modal-header">

                            <h2>Order Details</h2>

                            <button
                                onClick={() => setSelectedOrder(null)}
                            >
                                ✕
                            </button>

                        </div>

                        <div className="order-details">

                            <p>
                                <strong>Order ID:</strong>
                                {selectedOrder._id}
                            </p>

                            <p>
                                <strong>Customer:</strong>
                                {selectedOrder.customer}
                            </p>

                            <p>
                                <strong>Email:</strong>
                                {selectedOrder.email}
                            </p>

                            <p>
                                <strong>Product:</strong>
                                {selectedOrder.products}
                            </p>

                            <p>
                                <strong>Amount:</strong>
                                ₹{selectedOrder.amount}
                            </p>

                            <p>
                                <strong>Payment Method:</strong>
                                {selectedOrder.paymentMethod}
                            </p>

                            <p>
                                <strong>Payment Status:</strong>
                                {selectedOrder.paymentStatus}
                            </p>

                            <p>
                                <strong>Order Status:</strong>
                                {selectedOrder.status}
                            </p>

                            <p>
                                <strong>Date:</strong>
                                {selectedOrder.date}
                            </p>

                        </div>


                        {/* Update Status */}
                        <div className="update-order-status">

                            <label>Update Order Status</label>

                            <select
                                value={selectedOrder.status}
                                disabled={selectedOrder.status === "Cancelled" || selectedOrder.status === "Delivered"}
                                onChange={(e) => {

                                    const newStatus = e.target.value;

                                    handleStatusChange(
                                        selectedOrder._id,
                                        newStatus
                                    );

                                    setSelectedOrder({
                                        ...selectedOrder,
                                        status: newStatus
                                    });

                                }}
                            >
                                <option value="Processing">Processing</option>
                                <option value="Shipped">Shipped</option>
                                <option value="Delivered">Delivered</option>
                            </select>

                        </div>


                        <div className="order-modal-actions">

                            {selectedOrder.status !== "Cancelled" &&
                             selectedOrder.status !== "Delivered" && (

                                <button
                                    className="cancel-order-btn"
                                    onClick={() => handleCancel(selectedOrder._id)}
                                >
                                    Cancel Order
                                </button>

                            )}

                            <button
                                className="close-order-btn"
                                onClick={() => setSelectedOrder(null)}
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

export default ManageOrders;