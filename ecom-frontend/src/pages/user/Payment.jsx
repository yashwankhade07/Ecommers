import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Payment.css";

const Payment = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const order = location.state?.order || null;
    const items = Array.isArray(order?.items) ? order.items : [];
    const totalAmount =
        location.state?.amount ??
        items.reduce(
            (sum, item) => sum + (item.subTotal ?? item.price * item.quantity),
            0
        );

    const [method, setMethod] = useState("UPI");

    return (
        <div className="payment-page">
            <div className="payment-heading">
                <h1>Payment</h1>
                <p>Complete your payment to confirm your order.</p>
            </div>

            <div className="payment-layout">
                {/* Payment Methods (Static UI) */}
                <div className="payment-methods-card">
                    <h2>Select Payment Method</h2>

                    <div className="payment-options">
                        <label
                            className={`payment-option ${method === "UPI" ? "active" : ""}`}
                        >
                            <input
                                type="radio"
                                name="paymentMethod"
                                value="UPI"
                                checked={method === "UPI"}
                                onChange={(e) => setMethod(e.target.value)}
                            />
                            <div>
                                <strong>UPI</strong>
                                <p>Google Pay, PhonePe, Paytm, BHIM</p>
                            </div>
                        </label>

                        <label
                            className={`payment-option ${method === "Card" ? "active" : ""}`}
                        >
                            <input
                                type="radio"
                                name="paymentMethod"
                                value="Card"
                                checked={method === "Card"}
                                onChange={(e) => setMethod(e.target.value)}
                            />
                            <div>
                                <strong>Credit / Debit Card</strong>
                                <p>Visa, MasterCard, RuPay</p>
                            </div>
                        </label>

                        <label
                            className={`payment-option ${method === "NetBanking" ? "active" : ""}`}
                        >
                            <input
                                type="radio"
                                name="paymentMethod"
                                value="NetBanking"
                                checked={method === "NetBanking"}
                                onChange={(e) => setMethod(e.target.value)}
                            />
                            <div>
                                <strong>Net Banking</strong>
                                <p>All major Indian banks</p>
                            </div>
                        </label>
                    </div>

                    {method === "UPI" && (
                        <div className="payment-form">
                            <label>UPI ID</label>
                            <input type="text" placeholder="example@upi" />
                        </div>
                    )}

                    {method === "Card" && (
                        <div className="payment-form">
                            <label>Card Number</label>
                            <input type="text" placeholder="1234 5678 9012 3456" />

                            <div className="payment-form-row">
                                <div>
                                    <label>Expiry Date</label>
                                    <input type="text" placeholder="MM / YY" />
                                </div>
                                <div>
                                    <label>CVV</label>
                                    <input type="password" placeholder="123" />
                                </div>
                            </div>

                            <label>Card Holder Name</label>
                            <input type="text" placeholder="Full Name" />
                        </div>
                    )}

                    {method === "NetBanking" && (
                        <div className="payment-form">
                            <label>Select Bank</label>
                            <select defaultValue="">
                                <option value="" disabled>
                                    Choose your bank
                                </option>
                                <option value="SBI">State Bank of India</option>
                                <option value="HDFC">HDFC Bank</option>
                                <option value="ICICI">ICICI Bank</option>
                                <option value="Axis">Axis Bank</option>
                            </select>
                        </div>
                    )}

                    <button
                        type="button"
                        className="pay-now-btn"
                        disabled
                    >
                        Pay ₹{Number(totalAmount).toFixed(2)} (Coming Soon)
                    </button>

                    <p className="payment-note">
                        Payment gateway integration is coming soon. This page is currently a static preview.
                    </p>
                </div>

                {/* Order Summary */}
                <div className="payment-summary-card">
                    <h2>Order Summary</h2>

                    {order?._id && (
                        <div className="payment-summary-row">
                            <span>Order ID</span>
                            <strong className="payment-order-id">{order._id}</strong>
                        </div>
                    )}

                    {items.length > 0 && (
                        <div className="payment-items-list">
                            {items.map((item, index) => (
                                <div className="payment-summary-row" key={index}>
                                    <span>
                                        {item.name} × {item.quantity}
                                    </span>
                                    <span>
                                        ₹{(item.subTotal ?? item.price * item.quantity).toFixed(2)}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}

                    <div className="payment-summary-row">
                        <span>Delivery</span>
                        <span className="payment-free">FREE</span>
                    </div>

                    <hr />

                    <div className="payment-summary-total">
                        <span>Total Payable</span>
                        <span>₹{Number(totalAmount).toFixed(2)}</span>
                    </div>

                    <button
                        type="button"
                        className="payment-back-btn"
                        onClick={() => navigate("/shop/orders")}
                    >
                        Go to My Orders
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Payment;
