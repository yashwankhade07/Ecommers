import React, { useEffect, useState } from "react";
import axios from "axios";
import "./MyOrders.css";

const MyOrders = ({ API_URL }) => {

    const api = axios.create({
        baseURL: API_URL || import.meta.env.VITE_API_URL || "http://localhost:3000/api/v1",
        withCredentials: true
    });

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [filterStatus, setFilterStatus] = useState("All");
    const [selectedOrder, setSelectedOrder] = useState(null);

    const formatBackendOrder = (order) => {
        const items = Array.isArray(order.items) ? order.items : [];
        const products = items.map((item) => ({
            name: item.name,
            image:
                typeof item.productImage === "object"
                    ? item.productImage?.url
                    : item.productImage || "https://placehold.co/100x100",
            quantity: item.quantity,
            price: item.price
        }));
        const totalAmount = items.reduce(
            (sum, item) => sum + (item.subTotal ?? item.price * item.quantity),
            0
        );

        return {
            _id: order._id,
            date: order.createdAt
                ? new Date(order.createdAt).toISOString().split("T")[0]
                : "—",
            products,
            totalAmount,
            paymentMethod: order.paymentMethod || "—",
            paymentStatus: order.paymentStatus || "pending",
            status: order.orderStatus || order.status || "pending"
        };
    };

    useEffect(() => {
        const fetchUserOrders = async () => {
            try {
                setLoading(true);
                setError("");
                const res = await api.get("/order/user-orders");
                console.log("User orders response:", res);
                if (res.data?.success && Array.isArray(res.data.data)) {
                    console.log("User orders:", res.data.data);
                    setOrders(res.data.data.map(formatBackendOrder));
                } else {
                    setOrders([]);
                }
            } catch (err) {
                console.error("Failed to fetch user orders:", err);
                setError(
                    err.response?.data?.message || "Failed to load your orders."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchUserOrders();
    }, []);

    const handleViewOrder = async (order) => {
        setSelectedOrder(order);
        if (!/^[a-f\d]{24}$/i.test(order._id)) return;

        try {
            const res = await api.get(`/order/${order._id}`);
            if (res.data?.success && res.data.data) {
                setSelectedOrder(formatBackendOrder(res.data.data));
            }
        } catch (error) {
            console.error("Failed to fetch order details:", error);
        }
    };

    // Cancel order
    const cancelOrder = (orderId) => {

        const confirmCancel = window.confirm(
            "Are you sure you want to cancel this order?"
        );

        if (!confirmCancel) return;

        setOrders((prevOrders) =>
            prevOrders.map((order) => {

                if (order._id === orderId) {
                    return {
                        ...order,
                        status: "Cancelled"
                    };
                }

                return order;
            })
        );

        setSelectedOrder(null);
    };

    // Search and filter orders
    const filteredOrders = orders.filter((order) => {

        const matchesSearch = order._id
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesStatus =
            filterStatus === "All" ||
            order.status.toLowerCase() === filterStatus.toLowerCase();

        return matchesSearch && matchesStatus;
    });

    // Order status CSS class
    const getStatusClass = (status) => {
        return status.toLowerCase().replace(" ", "-");
    };

    return (
        <div className="my-orders-page">

            {/* Heading */}
            <div className="orders-heading">

                <div>
                    <h1>My Orders</h1>
                    <p>Track and manage your purchases.</p>
                </div>

                <span>{orders.length} Orders</span>

            </div>


            {/* Search and Filter */}
            <div className="orders-filter-section">

                <input
                    type="text"
                    placeholder="Search by Order ID..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                >
                    <option value="All">All Orders</option>
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="Processing">Processing</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                </select>

            </div>


            {/* Orders List */}
            <div className="orders-list">

                {loading ? (

                    <div className="no-orders">
                        <h2>Loading orders...</h2>
                    </div>

                ) : error ? (

                    <div className="no-orders">
                        <h2>{error}</h2>
                    </div>

                ) : filteredOrders.length > 0 ? (

                    filteredOrders.map((order) => (

                        <div className="order-card" key={order._id}>

                            {/* Order Header */}
                            <div className="order-card-header">

                                <div>
                                    <span>ORDER ID</span>
                                    <h3>{order._id}</h3>
                                </div>

                                <div>
                                    <span>ORDER DATE</span>
                                    <h3>{order.date}</h3>
                                </div>

                                <div>
                                    <span>TOTAL AMOUNT</span>
                                    <h3>₹{order.totalAmount.toFixed(2)}</h3>
                                </div>

                                <span className={`order-status ${getStatusClass(order.status)}`}>
                                    {order.status}
                                </span>

                            </div>


                            {/* Order Products */}
                            <div className="order-products">

                                {order.products.map((product, index) => (

                                    <div className="order-product" key={index}>

                                        <img
                                            src={product.productImage}
                                            alt={product.name}
                                        />

                                        <div className="order-product-info">

                                            <h4>{product.name}</h4>

                                            <p>
                                                Quantity: {product.quantity}
                                            </p>

                                            <p>
                                                ₹{product.price.toFixed(2)}
                                            </p>

                                        </div>

                                    </div>

                                ))}

                            </div>


                            {/* Order Footer */}
                            <div className="order-card-footer">

                                <div className="payment-info">

                                    <span>
                                        Payment: <strong>{order.paymentMethod}</strong>
                                    </span>

                                    <span>
                                        Payment Status:
                                        <strong className={getStatusClass(order.paymentStatus)}>
                                            {" "}{order.paymentStatus}
                                        </strong>
                                    </span>

                                </div>

                                <div className="order-actions">

                                    <button
                                        className="view-order-btn"
                                        onClick={() => handleViewOrder(order)}
                                    >
                                        View Details
                                    </button>

                                    {(order.status === "Processing") && (

                                        <button
                                            className="cancel-order-btn"
                                            onClick={() => cancelOrder(order._id)}
                                        >
                                            Cancel Order
                                        </button>

                                    )}

                                </div>

                            </div>

                        </div>

                    ))

                ) : (

                    <div className="no-orders">
                        <h2>No orders found</h2>
                        <p>Your orders will appear here.</p>
                    </div>

                )}

            </div>


            {/* Order Details Modal */}
            {selectedOrder && (

                <div
                    className="order-modal-overlay"
                    onClick={() => setSelectedOrder(null)}
                >

                    <div
                        className="order-modal"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <button
                            className="close-modal-btn"
                            onClick={() => setSelectedOrder(null)}
                        >
                            ×
                        </button>

                        <h2>Order Details</h2>

                        <p>
                            Order ID: <strong>{selectedOrder._id}</strong>
                        </p>

                        <p>
                            Date: {selectedOrder.date}
                        </p>

                        <p>
                            Status: {selectedOrder.status}
                        </p>

                        <p>
                            Payment Method: {selectedOrder.paymentMethod}
                        </p>

                        <p>
                            Payment Status: {selectedOrder.paymentStatus}
                        </p>

                        <hr />

                        {selectedOrder.products.map((product, index) => (

                            <div className="modal-order-product" key={index}>
                                <span>{product.name} × {product.quantity}</span>
                                <strong>₹{(product.price * product.quantity).toFixed(2)}</strong>
                            </div>

                        ))}

                        <hr />

                        <div className="modal-total">
                            <span>Total Amount</span>
                            <strong>₹{selectedOrder.totalAmount.toFixed(2)}</strong>
                        </div>

                        {selectedOrder.status === "Processing" && (

                            <button
                                className="cancel-order-btn modal-cancel-btn"
                                onClick={() => cancelOrder(selectedOrder._id)}
                            >
                                Cancel Order
                            </button>

                        )}

                    </div>

                </div>

            )}

        </div>
    );
};

export default MyOrders;