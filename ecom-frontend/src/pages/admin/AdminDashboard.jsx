import React from "react";
import { Link } from "react-router-dom";
import "./AdminDashboard.css";

const AdminDashboard = () => {

    const stats = [
        { title: "Total Products", value: "120", icon: <i className="fa-solid fa-box-open"></i> },
        { title: "Total Orders", value: "85", icon: <i className="fa-solid fa-cart-shopping"></i> },
        { title: "Total Users", value: "250", icon: <i className="fa-solid fa-users"></i> },
        { title: "Total Revenue", value: "₹45,000", icon:<i className="fa-solid fa-dollar-sign"></i> }
    ];

    const orders = [
        {
            id: "#ORD001",
            customer: "Rahul Sharma",
            product: "Wireless Headphones",
            amount: "₹1,999",
            status: "Delivered"
        },
        {
            id: "#ORD002",
            customer: "Amit Patil",
            product: "Smart Watch",
            amount: "₹2,499",
            status: "Pending"
        },
        {
            id: "#ORD003",
            customer: "Priya Singh",
            product: "Running Shoes",
            amount: "₹1,599",
            status: "Shipped"
        },
        {
            id: "#ORD004",
            customer: "Rohit Kumar",
            product: "Backpack",
            amount: "₹999",
            status: "Cancelled"
        }
    ];

    return (
        <div className="admin-dashboard">

            {/* Statistics */}
            <section className="admin-stats">

                {stats.map((item, index) => (
                    <div className="stat-card" key={index}>

                        <div className="stat-icon">
                            {item.icon}
                        </div>

                        <div>
                            <p>{item.title}</p>
                            <h2>{item.value}</h2>
                        </div>

                    </div>
                ))}

            </section>


            {/* Recent Orders */}
            <section className="recent-orders">

                <div className="orders-header">
                    <h2>Recent Orders</h2>

                    <Link to="/admin/orders">
                        View All
                    </Link>
                </div>

                <div className="table-container">

                    <table>

                        <thead>
                            <tr>
                                <th>Order ID</th>
                                <th>Customer</th>
                                <th>Product</th>
                                <th>Amount</th>
                                <th>Status</th>
                            </tr>
                        </thead>

                        <tbody>

                            {orders.map((order) => (
                                <tr key={order.id}>

                                    <td>{order.id}</td>
                                    <td>{order.customer}</td>
                                    <td>{order.product}</td>
                                    <td>{order.amount}</td>

                                    <td>
                                        <span className={`order-status ${order.status.toLowerCase()}`}>
                                            {order.status}
                                        </span>
                                    </td>

                                </tr>
                            ))}

                        </tbody>

                    </table>

                </div>

            </section>

        </div>
    );
};

export default AdminDashboard;