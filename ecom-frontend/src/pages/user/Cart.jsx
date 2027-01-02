import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Cart.css";

const Cart = ({ API_URL }) => {
    const navigate = useNavigate();

    const api = axios.create({
        baseURL: API_URL || import.meta.env.VITE_API_URL || "http://localhost:3000/api/v1",
        withCredentials: true
    });

    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [paymentMethod, setPaymentMethod] = useState("COD");
    const [checkingOut, setCheckingOut] = useState(false);

    const [addresses, setAddresses] = useState([]);
    const [showAddresses, setShowAddresses] = useState(false);
    const [loadingAddresses, setLoadingAddresses] = useState(false);
    const [addressError, setAddressError] = useState("");
    const [selectedAddressIndex, setSelectedAddressIndex] = useState(null);
    const [showAddAddressForm, setShowAddAddressForm] = useState(false);
    const [savingAddress, setSavingAddress] = useState(false);
    const [newAddress, setNewAddress] = useState({
        fullName: "",
        phone: "",
        street: "",
        city: "",
        state: "",
        country: "",
        pincode: ""
    });

    const handleAddressFieldChange = (e) => {
        const { name, value } = e.target;
        setNewAddress((prev) => ({ ...prev, [name]: value }));
    };

    const handleAddAddress = async (e) => {
        e.preventDefault();
        try {
            setSavingAddress(true);
            setAddressError("");
            const res = await api.post("/auth/add-address", newAddress);
            if (res.data?.success) {
                const payload = res.data.data;
                let updatedAddresses = [];

                if (Array.isArray(payload)) {
                    updatedAddresses = payload;
                } else if (Array.isArray(payload?.addresses)) {
                    updatedAddresses = payload.addresses;
                } else {
                    const profileRes = await api.get("/auth/profile");
                    if (
                        profileRes.data?.success &&
                        Array.isArray(profileRes.data.data?.addresses)
                    ) {
                        updatedAddresses = profileRes.data.data.addresses;
                    }
                }

                setAddresses(updatedAddresses);
                if (updatedAddresses.length > 0) {
                    setSelectedAddressIndex(updatedAddresses.length - 1);
                }
                setNewAddress({
                    fullName: "",
                    phone: "",
                    street: "",
                    city: "",
                    state: "",
                    country: "",
                    pincode: ""
                });
                setShowAddAddressForm(false);
                setShowAddresses(false);
                setError("");
            }
        } catch (err) {
            console.error("Failed to add address:", err);
            setAddressError(
                err.response?.data?.message || "Failed to add address."
            );
        } finally {
            setSavingAddress(false);
        }
    };

    const formatAddress = (addr) => {
        if (!addr) return "";
        if (typeof addr === "string") return addr;
        const parts = [
            addr.fullName || addr.name,
            addr.street || addr.addressLine1 || addr.address,
            addr.landmark,
            addr.city,
            addr.state,
            addr.pincode || addr.postalCode || addr.zip,
            addr.country
        ].filter(Boolean);
        return parts.length > 0 ? parts.join(", ") : JSON.stringify(addr);
    };

    const handleSetAddress = async () => {
        if (showAddresses) {
            setShowAddresses(false);
            return;
        }
        try {
            setLoadingAddresses(true);
            setAddressError("");
            setShowAddresses(true);
            const res = await api.get("/auth/profile");
            if (res.data?.success && res.data.data) {
                const userAddresses = Array.isArray(res.data.data.addresses)
                    ? res.data.data.addresses
                    : [];
                setAddresses(userAddresses);
                if (userAddresses.length === 0) {
                    setAddressError("No saved addresses found in your profile.");
                }
            }
        } catch (err) {
            console.error("Failed to fetch addresses:", err);
            setAddressError(
                err.response?.data?.message || "Failed to load saved addresses."
            );
        } finally {
            setLoadingAddresses(false);
        }
    };

    const formatCartItems = (items = []) =>
        items
            .filter((item) => item && item.product)
            .map((item) => {
                const product = item.product;
                const isPopulated = typeof product === "object";
                return {
                    _id: isPopulated ? product._id : product,
                    name: isPopulated ? product.name : "Product",
                    price: item.price ?? (isPopulated ? product.price : 0),
                    discount: isPopulated ? (product.discount ?? 0) : 0,
                    image: isPopulated
                        ? (
                            (typeof product.image === "object" ? product.image?.url : product.image) ||
                            product.images?.[0] ||
                            "https://placehold.co/150x150"
                        )
                        : "https://placehold.co/150x150",
                    quantity: item.quantity ?? 1
                };
            });

    const fetchCart = async () => {
        try {
            setLoading(true);
            setError("");
            const res = await api.get("/cart/");
            if (res.data?.success && res.data.data) {
                setCartItems(formatCartItems(res.data.data.items));
            }
        } catch (err) {
            console.error("Failed to fetch cart:", err);
            setError(err.response?.data?.message || "Failed to load cart.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCart();
    }, []);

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
    const removeItem = async (productId) => {
        try {
            const res = await api.delete("/cart/remove", {
                data: { productId }
            });
            if (res.data?.success) {
                setCartItems((prevItems) =>
                    prevItems.filter((item) => item._id !== productId)
                );
            }
        } catch (err) {
            console.error("Failed to remove item from cart:", err);
            setError(err.response?.data?.message || "Failed to remove item.");
        }
    };

    // Place cart order
    const handleCheckout = async () => {
        if (cartItems.length === 0) return;

        if (selectedAddressIndex === null) {
            setError("Please select a delivery address before placing your order.");
            setShowAddresses(true);
            if (addresses.length === 0) {
                handleSetAddress();
            }
            return;
        }

        try {
            setCheckingOut(true);
            setError("");
            const res = await api.post("/order/create-order", {
                orderType: "cart",
                items: cartItems.map((item) => ({
                    product: item._id,
                    quantity: item.quantity
                })),
                paymentMethod,
                addressIndex: selectedAddressIndex
            });

            if (res.data?.success && res.data.data) {
                const createdOrder = res.data.data;
                setCartItems([]);
                if (paymentMethod === "Online") {
                    navigate("/shop/payment", {
                        state: {
                            order: createdOrder,
                            amount: subtotal
                        }
                    });
                    return;
                }
                alert(`Order placed successfully! Order ID: ${createdOrder._id}`);
                navigate("/shop/orders");
            }
        } catch (err) {
            console.error("Checkout failed:", err);
            setError(err.response?.data?.message || "Failed to place order.");
        } finally {
            setCheckingOut(false);
        }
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


            {error && (
                <div className="empty-cart">
                    <p>{error}</p>
                </div>
            )}

            {loading ? (

                <div className="empty-cart">
                    <p>Loading your cart...</p>
                </div>

            ) : cartItems.length === 0 ? (

                <div className="empty-cart">
                    <div className="empty-cart-icon">🛒</div>

                    <h2>Your cart is empty</h2>

                    <p>
                        Looks like you haven't added anything to your cart yet.
                    </p>

                    <button
                        className="continue-shopping-btn"
                        onClick={() => navigate("/shop/products")}
                    >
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

                        {/* Delivery Address Section */}
                        <div className="cart-address-section">
                            <div className="cart-address-header">
                                <span>Delivery Address</span>
                                <div className="cart-address-actions">
                                    <button
                                        type="button"
                                        className="set-address-btn"
                                        onClick={handleSetAddress}
                                    >
                                        {selectedAddressIndex !== null
                                            ? "Change"
                                            : "Set Address"}
                                    </button>
                                    <button
                                        type="button"
                                        className="add-address-btn"
                                        onClick={() => {
                                            setShowAddAddressForm((prev) => !prev);
                                            setAddressError("");
                                        }}
                                    >
                                        {showAddAddressForm ? "Cancel" : "+ Add"}
                                    </button>
                                </div>
                            </div>

                            {selectedAddressIndex !== null &&
                                addresses[selectedAddressIndex] && (
                                    <div className="selected-address-box">
                                        <p>{formatAddress(addresses[selectedAddressIndex])}</p>
                                    </div>
                                )}

                            {showAddAddressForm && (
                                <form
                                    className="add-address-form"
                                    onSubmit={handleAddAddress}
                                >
                                    <input
                                        type="text"
                                        name="fullName"
                                        placeholder="Full Name"
                                        value={newAddress.fullName}
                                        onChange={handleAddressFieldChange}
                                        required
                                    />
                                    <input
                                        type="tel"
                                        name="phone"
                                        placeholder="Phone Number"
                                        value={newAddress.phone}
                                        onChange={handleAddressFieldChange}
                                        required
                                    />
                                    <input
                                        type="text"
                                        name="street"
                                        placeholder="Street Address"
                                        value={newAddress.street}
                                        onChange={handleAddressFieldChange}
                                        required
                                    />
                                    <div className="address-form-row">
                                        <input
                                            type="text"
                                            name="city"
                                            placeholder="City"
                                            value={newAddress.city}
                                            onChange={handleAddressFieldChange}
                                            required
                                        />
                                        <input
                                            type="text"
                                            name="state"
                                            placeholder="State"
                                            value={newAddress.state}
                                            onChange={handleAddressFieldChange}
                                            required
                                        />
                                    </div>
                                    <div className="address-form-row">
                                        <input
                                            type="text"
                                            name="country"
                                            placeholder="Country"
                                            value={newAddress.country}
                                            onChange={handleAddressFieldChange}
                                            required
                                        />
                                        <input
                                            type="text"
                                            name="pincode"
                                            placeholder="Pincode"
                                            value={newAddress.pincode}
                                            onChange={handleAddressFieldChange}
                                            required
                                        />
                                    </div>

                                    {addressError && (
                                        <p className="address-error-text">
                                            {addressError}
                                        </p>
                                    )}

                                    <button
                                        type="submit"
                                        className="save-address-btn"
                                        disabled={savingAddress}
                                    >
                                        {savingAddress ? "Saving..." : "Save Address"}
                                    </button>
                                </form>
                            )}

                            {showAddresses && (
                                <div className="saved-addresses-list">
                                    {loadingAddresses ? (
                                        <p className="address-helper-text">
                                            Loading saved addresses...
                                        </p>
                                    ) : addressError && !showAddAddressForm ? (
                                        <p className="address-error-text">
                                            {addressError}
                                        </p>
                                    ) : (
                                        addresses.map((addr, index) => (
                                            <button
                                                type="button"
                                                key={addr._id || index}
                                                className={`saved-address-item ${
                                                    selectedAddressIndex === index
                                                        ? "selected"
                                                        : ""
                                                }`}
                                                onClick={() => {
                                                    setSelectedAddressIndex(index);
                                                    setShowAddresses(false);
                                                    setError("");
                                                }}
                                            >
                                                <span className="address-text">
                                                    {formatAddress(addr)}
                                                </span>
                                                {selectedAddressIndex === index && (
                                                    <span className="address-check">✓</span>
                                                )}
                                            </button>
                                        ))
                                    )}
                                </div>
                            )}
                        </div>

                        <div className="summary-row" style={{ alignItems: "center" }}>
                            <span>Payment Method</span>
                            <select
                                value={paymentMethod}
                                onChange={(e) => setPaymentMethod(e.target.value)}
                                style={{
                                    padding: "6px 8px",
                                    border: "1px solid #d1d5db",
                                    borderRadius: "5px",
                                    fontSize: "13px"
                                }}
                            >
                                <option value="COD">COD</option>
                                <option value="Online">Online</option>
                            </select>
                        </div>

                        <hr />

                        <div className="summary-total">
                            <span>Total Amount</span>
                            <span>₹{subtotal.toFixed(2)}</span>
                        </div>

                        <button
                            className="checkout-btn"
                            onClick={handleCheckout}
                            disabled={checkingOut}
                        >
                            {checkingOut ? "Placing Order..." : "Proceed to Checkout →"}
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