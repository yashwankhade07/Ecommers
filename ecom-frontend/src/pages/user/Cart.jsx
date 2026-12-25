import React, { useState } from "react";
import "./Cart.css";

const Cart = () => {

    const [cartItems, setCartItems] = useState([
        {
            _id: 1,
            name: "Wireless Headphones",
            price: 1999,
            discount: 15,
            image: "https://placehold.co/150x150",
            quantity: 1
        },
        {
            _id: 2,
            name: "Smart Watch",
            price: 2499,
            discount: 10,
            image: "https://placehold.co/150x150",
            quantity: 2
        },
        {
            _id: 3,
            name: "Running Shoes",
            price: 1599,
            discount: 20,
            image: "https://placehold.co/150x150",
            quantity: 1
        }
    ]);

    // Calculate discounted price
    const getSellingPrice = (price, discount) => {
        return price - (price * discount / 100);
    };

    // Increase or decrease quantity
    const updateQuantity = (id, action) => {

        setCartItems((prevItems) =>
            prevItems.map((item) => {

                if (item._id === id) {

                    let newQuantity = item.quantity;

                    if (action === "increase") {
                        newQuantity += 1;
                    }

                    if (action === "decrease" && newQuantity > 1) {
                        newQuantity -= 1;
                    }

                    return {
                        ...item,
                        quantity: newQuantity
                    };
                }

                return item;
            })
        );
    };

    // Remove product
    const removeItem = (id) => {
        setCartItems((prevItems) =>
            prevItems.filter((item) => item._id !== id)
        );
    };

    // Calculate subtotal
    const subtotal = cartItems.reduce((total, item) => {
        return total +
            (getSellingPrice(item.price, item.discount) * item.quantity);
    }, 0);

    const totalItems = cartItems.reduce((total, item) => {
        return total + item.quantity;
    }, 0);

    return (
        <div className="cart-page">

            <div className="cart-heading">
                <div>
                    <h1>Shopping Cart</h1>
                    <p>Review your products before checkout.</p>
                </div>

                <span>{totalItems} Items</span>
            </div>


            {cartItems.length === 0 ? (

                <div className="empty-cart">
                    <div className="empty-cart-icon">🛒</div>

                    <h2>Your cart is empty</h2>

                    <p>
                        Looks like you haven't added anything to your cart yet.
                    </p>

                    <button className="continue-shopping-btn">
                        Continue Shopping
                    </button>
                </div>

            ) : (

                <div className="cart-layout">

                    {/* Cart Products */}
                    <div className="cart-items-section">

                        <div className="cart-table-heading">
                            <span>Product</span>
                            <span>Price</span>
                            <span>Quantity</span>
                            <span>Total</span>
                        </div>

                        {cartItems.map((item) => {

                            const sellingPrice = getSellingPrice(
                                item.price,
                                item.discount
                            );

                            const itemTotal = sellingPrice * item.quantity;

                            return (

                                <div className="cart-item" key={item._id}>

                                    <div className="cart-product-info">

                                        <img
                                            src={item.image}
                                            alt={item.name}
                                        />

                                        <div>
                                            <h3>{item.name}</h3>

                                            <p>
                                                {item.discount}% discount
                                            </p>

                                            <button
                                                className="remove-item-btn"
                                                onClick={() => removeItem(item._id)}
                                            >
                                                Remove
                                            </button>
                                        </div>

                                    </div>

                                    <div className="cart-price">
                                        ₹{sellingPrice.toFixed(2)}
                                    </div>

                                    <div className="quantity-control">

                                        <button
                                            onClick={() =>
                                                updateQuantity(item._id, "decrease")
                                            }
                                            disabled={item.quantity === 1}
                                        >
                                            −
                                        </button>

                                        <span>{item.quantity}</span>

                                        <button
                                            onClick={() =>
                                                updateQuantity(item._id, "increase")
                                            }
                                        >
                                            +
                                        </button>

                                    </div>

                                    <div className="cart-item-total">
                                        ₹{itemTotal.toFixed(2)}
                                    </div>

                                </div>

                            );
                        })}

                    </div>


                    {/* Order Summary */}
                    <div className="cart-summary">

                        <h2>Order Summary</h2>

                        <div className="summary-row">
                            <span>Total Items</span>
                            <span>{totalItems}</span>
                        </div>

                        <div className="summary-row">
                            <span>Subtotal</span>
                            <span>₹{subtotal.toFixed(2)}</span>
                        </div>

                        <div className="summary-row">
                            <span>Delivery</span>
                            <span className="free-delivery">FREE</span>
                        </div>

                        <hr />

                        <div className="summary-total">
                            <span>Total Amount</span>
                            <span>₹{subtotal.toFixed(2)}</span>
                        </div>

                        <button className="checkout-btn">
                            Proceed to Checkout →
                        </button>

                        <p className="secure-checkout">
                            Secure checkout • Your information is protected
                        </p>

                    </div>

                </div>

            )}

        </div>
    );
};

export default Cart;