import React, { useState } from "react";
import "./MyOrders.css";

const MyOrders = () => {

    const [orders, setOrders] = useState([
        {
            _id: "ORD1001",
            date: "2026-12-20",
            products: [
                {
                    name: "Wireless Headphones",
                    image: "https://placehold.co/100x100",
                    quantity: 1,
                    price: 1699
                },
                {
                    name: "Smart Watch",
                    image: "https://placehold.co/100x100",
                    quantity: 1,
                    price: 2249
                }
            ],
            totalAmount: 3948,
            paymentMethod: "Online",
            paymentStatus: "Paid",
            status: "Delivered"
        },
        {
            _id: "ORD1002",
            date: "2026-12-22",
            products: [
                {
                    name: "Running Shoes",
                    image: "https://placehold.co/100x100",
                    quantity: 1,
                    price: 1279
                }
            ],
            totalAmount: 1279,
            paymentMethod: "COD",
            paymentStatus: "Pending",
            status: "Processing"
        },
        {
            _id: "ORD1003",
            date: "2026-12-23",
            products: [
                {
                    name: "Travel Backpack",
                    image: "https://placehold.co/100x100",
                    quantity: 2,
                    price: 949
                }
            ],
            totalAmount: 1898,
            paymentMethod: "Online",
            paymentStatus: "Paid",
            status: "Shipped"
        },
        {
            _id: "ORD1004",
            date: "2026-12-24",
            products: [
                {
                    name: "Bluetooth Speaker",
                    image: "https://placehold.co/100x100",
                    quantity: 1,
                    price: 1349
                }
            ],
            totalAmount: 1349,
            paymentMethod: "COD",
            paymentStatus: "Pending",
            status: "Cancelled"
        }
    ]);

    const [search, setSearch] = useState("");
    const [filterStatus, setFilterStatus] = useState("All");
    const [selectedOrder, setSelectedOrder] = useState(null);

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
            order.status === filterStatus;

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
                    <option value="Processing">Processing</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                </select>

            </div>


            {/* Orders List */}
            <div className="orders-list">

                {filteredOrders.length > 0 ? (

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
                                            src={product.image}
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
                                        onClick={() => setSelectedOrder(order)}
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