import React, { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import "./ProductDetails.css";

const ProductDetails = ({ API_URL }) => {
    const { id } = useParams();
    const location = useLocation();
    const navigate = useNavigate();

    const api = axios.create({
        baseURL: API_URL || import.meta.env.VITE_API_URL || "http://localhost:3000/api/v1",
        withCredentials: true
    });

    const [product, setProduct] = useState(location.state?.product || null);
    const [loading, setLoading] = useState(!location.state?.product);
    const [fetchError, setFetchError] = useState("");
    const [quantity, setQuantity] = useState(1);
    const [added, setAdded] = useState(false);
    const [cartError, setCartError] = useState("");
    const [paymentMethod, setPaymentMethod] = useState("COD");
    const [ordering, setOrdering] = useState(false);
    const [orderMessage, setOrderMessage] = useState("");

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                if (!location.state?.product) {
                    setLoading(true);
                }
                setFetchError("");
                const res = await api.get(`/product/${id}`);
                if (res.data?.success && res.data.data) {
                    setProduct(res.data.data);
                }
            } catch (error) {
                console.error("Failed to fetch product:", error);
                if (!location.state?.product) {
                    setFetchError(
                        error.response?.data?.message || "Product not found."
                    );
                }
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchProduct();
        }
    }, [id]);

    if (loading) {
        return (
            <div className="product-details-page">
                <div className="product-not-found">
                    <p>Loading product...</p>
                </div>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="product-details-page">
                <div className="product-not-found">
                    <h2>Product not found</h2>
                    <p>
                        {fetchError ||
                            "The product you are looking for does not exist or has been removed."}
                    </p>
                    <button
                        className="back-btn"
                        onClick={() => navigate("/shop/products")}
                    >
                        ← Back to Products
                    </button>
                </div>
            </div>
        );
    }

    const imageUrl =
        typeof product.image === "object"
            ? product.image?.url
            : product.image;

    const categoryName =
        typeof product.category === "object"
            ? product.category?.name
            : product.category;

    const inStock = product.stock === undefined ? true : product.stock > 0;

    const originalPrice =
        product.discount > 0
            ? Math.round(product.price / (1 - product.discount / 100))
            : null;

    const description =
        product.description ||
        `Discover the ${product.name} from our ${categoryName} collection. Designed for everyday quality, reliability, and great value.`;

    const handleAddToCart = async () => {
        try {
            setCartError("");
            setOrderMessage("");
            const res = await api.post("/cart/add-to-cart", {
                productId: product._id,
                quantity
            });
            if (res.data?.success) {
                setAdded(true);
                setTimeout(() => setAdded(false), 1500);
            }
        } catch (error) {
            console.error("Failed to add to cart:", error);
            setCartError(
                error.response?.data?.message || "Could not add product to cart."
            );
        }
    };

    const handleBuyNow = async () => {
        try {
            setOrdering(true);
            setCartError("");
            setOrderMessage("");
            const res = await api.post("/order/create-order", {
                orderType: "single",
                productId: product._id,
                quantity,
                paymentMethod
            });
            if (res.data?.success && res.data.data) {
                const createdOrder = res.data.data;
                setProduct((prev) =>
                    prev && prev.stock !== undefined
                        ? { ...prev, stock: Math.max(0, prev.stock - quantity) }
                        : prev
                );
                if (paymentMethod === "Online") {
                    navigate("/shop/payment", {
                        state: {
                            order: createdOrder,
                            amount: product.price * quantity
                        }
                    });
                    return;
                }
                setOrderMessage(`Order placed successfully! (ID: ${createdOrder._id})`);
            }
        } catch (error) {
            console.error("Failed to create order:", error);
            setCartError(
                error.response?.data?.message || "Could not place order."
            );
        } finally {
            setOrdering(false);
        }
    };

    return (
        <div className="product-details-page">
            {/* Breadcrumb / Back Navigation */}
            <div className="product-details-topbar">
                <button
                    className="back-link-btn"
                    onClick={() => navigate(-1)}
                >
                    ← Back
                </button>
                <span className="product-breadcrumb">
                    Shop / {categoryName} / {product.name}
                </span>
            </div>

            {/* Main Single Product Layout */}
            <div className="product-details-container">
                {/* Product Image */}
                <div className="product-details-image">
                    <img src={imageUrl || "https://placehold.co/500x450"} alt={product.name} />
                    {product.discount > 0 && (
                        <span className="details-discount-badge">
                            {product.discount}% OFF
                        </span>
                    )}
                </div>

                {/* Product Information */}
                <div className="product-details-info">
                    <span className="details-category">{categoryName}</span>

                    <h1>{product.name}</h1>

                    <div className="details-meta">
                        <span className="details-rating">★ 4.5 (120 Reviews)</span>
                        <span className="details-stock">
                            {inStock
                                ? (product.stock !== undefined ? `In Stock (${product.stock})` : "In Stock")
                                : "Out of Stock"}
                        </span>
                    </div>

                    <div className="details-price-box">
                        <span className="details-price">₹{product.price}</span>
                        {originalPrice && (
                            <span className="details-original-price">₹{originalPrice}</span>
                        )}
                        {product.discount > 0 && (
                            <span className="details-save-badge">
                                Save {product.discount}%
                            </span>
                        )}
                    </div>

                    <p className="details-description">{description}</p>

                    {/* Quantity Selector */}
                    <div className="details-quantity">
                        <label>Quantity</label>
                        <div className="quantity-control">
                            <button
                                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                                aria-label="Decrease quantity"
                            >
                                −
                            </button>
                            <span>{quantity}</span>
                            <button
                                onClick={() =>
                                    setQuantity((q) =>
                                        product.stock !== undefined
                                            ? Math.min(product.stock || 1, q + 1)
                                            : q + 1
                                    )
                                }
                                aria-label="Increase quantity"
                            >
                                +
                            </button>
                        </div>
                    </div>

                    {/* Payment Method */}
                    <div className="details-quantity">
                        <label htmlFor="payment-method">Payment Method</label>
                        <select
                            id="payment-method"
                            value={paymentMethod}
                            onChange={(e) => setPaymentMethod(e.target.value)}
                            style={{
                                width: "fit-content",
                                padding: "8px 12px",
                                border: "1px solid #d1d5db",
                                borderRadius: "6px",
                                fontSize: "14px"
                            }}
                        >
                            <option value="COD">Cash on Delivery (COD)</option>
                            <option value="Online">Online Payment</option>
                        </select>
                    </div>

                    {/* Action Buttons */}
                    <div className="details-actions">
                        <button
                            className={`details-add-cart-btn ${added ? "added" : ""}`}
                            onClick={handleAddToCart}
                            disabled={!inStock}
                        >
                            {added ? "Added to Cart ✓" : "Add to Cart"}
                        </button>

                        <button
                            className="details-buy-now-btn"
                            onClick={handleBuyNow}
                            disabled={!inStock || ordering}
                        >
                            {ordering ? "Placing Order..." : "Buy Now"}
                        </button>
                    </div>

                    {orderMessage && (
                        <p style={{ color: "#15803d", fontSize: "14px", fontWeight: 600, margin: 0 }}>
                            {orderMessage}
                        </p>
                    )}

                    {cartError && (
                        <p style={{ color: "#dc2626", fontSize: "14px", margin: 0 }}>
                            {cartError}
                        </p>
                    )}

                    {/* Highlights */}
                    <div className="details-highlights">
                        <div className="highlight-item">
                            <i className="fa-solid fa-truck"></i>
                            <span>Free delivery on orders above ₹499</span>
                        </div>
                        <div className="highlight-item">
                            <i className="fa-solid fa-rotate-left"></i>
                            <span>7-day easy return policy</span>
                        </div>
                        <div className="highlight-item">
                            <i className="fa-solid fa-shield-halved"></i>
                            <span>100% genuine quality guarantee</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
