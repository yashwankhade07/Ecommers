import React, { useEffect, useState } from "react";
import axios from "axios";
import "./ManageOrders.css";

const ManageOrders = ({ API_URL }) => {

    const api = axios.create({
        baseURL: API_URL || import.meta.env.VITE_API_URL || "http://localhost:3000/api/v1",
        withCredentials: true
    });

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const formatOrder = (order) => {
        const items = Array.isArray(order.items) ? order.items : [];
        const total = items.reduce(
            (sum, item) => sum + (item.subTotal ?? item.price * item.quantity),
            0
        );
        const userObj = typeof order.user === "object" && order.user !== null ? order.user : null;

        return {
            _id: order._id || "",
            customer: userObj?.username || userObj?.fullName || (typeof order.user === "string" ? order.user : "Customer"),
            email: userObj?.email || "",
            products: items.map((i) => `${i.name} (x${i.quantity})`).join(", ") || "—",
            amount: total,
            paymentMethod: order.paymentMethod || "—",
            paymentStatus: order.paymentStatus || "pending",
            status: order.orderStatus || order.status || "pending",
            date: order.createdAt
                ? new Date(order.createdAt).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric"
                  })
                : "—"
        };
    };

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                setLoading(true);
                setError("");
                const res = await api.get("/order/all-orders");
                console.log("All orders response:", res);
                if (res.data?.success && Array.isArray(res.data.data)) {
                    console.log("All orders:", res.data.data);
                    setOrders(res.data.data.map(formatOrder));
                } else {
                    setOrders([]);
                    setError(
                        "Orders response did not include an orders array. Check getAllOrders controller on backend."
                    );
                }
            } catch (err) {
                console.error("Failed to fetch orders:", err);
                setError(
                    err.response?.data?.message || "Failed to load orders."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, []);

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

                        {loading ? (
                            <tr>
                                <td colSpan="8" className="no-orders">
                                    Loading orders...
                                </td>
                            </tr>
                        ) : error ? (
                            <tr>
                                <td colSpan="8" className="no-orders" style={{ color: "#dc2626" }}>
                                    {error}
                                </td>
                            </tr>
                        ) : filteredOrders.map((order) => (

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

                        {!loading && !error && filteredOrders.length === 0 && (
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