import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./ProductCard.css";

const ProductCard = ({ product, onAddToCart, API_URL }) => {
    const navigate = useNavigate();
    const [added, setAdded] = useState(false);

    const api = axios.create({
        baseURL: API_URL || import.meta.env.VITE_API_URL || "http://localhost:3000/api/v1",
        withCredentials: true
    });

    const handleCardClick = () => {
        navigate(`/shop/products/${product._id}`, { state: { product } });
    };

    const handleAddToCart = async (e) => {
        e.stopPropagation();
        try {
            const res = await api.post("/cart/add-to-cart", {
                productId: product._id,
                quantity: 1
            });
            if (res.data?.success) {
                if (onAddToCart) {
                    onAddToCart(product, res.data.data);
                }
                setAdded(true);
                setTimeout(() => setAdded(false), 1500);
            }
        } catch (error) {
            console.error("Failed to add to cart:", error);
        }
    };

    const imageUrl =
        typeof product.image === "object"
            ? product.image?.url
            : product.image;

    const categoryName =
        typeof product.category === "object"
            ? product.category?.name
            : product.category;

    return (
        <div className="product-card" onClick={handleCardClick}>

            <div className="product-image">
                <img src={imageUrl || "https://placehold.co/300x250"} alt={product.name} />

                <span className="discount-badge">
                    {product.discount}% OFF
                </span>
            </div>

            <div className="product-info">

                <span className="product-category">
                    {categoryName}
                </span>

                <h3>{product.name}</h3>

                <div className="product-price">
                    <span>₹{product.price}</span>
                </div>

                <button
                    className={`add-cart-btn ${added ? "added" : ""}`}
                    onClick={handleAddToCart}
                >
                    {added ? "Added to Cart ✓" : "Add to Cart"}
                </button>

            </div>

        </div>
    );
};

export default ProductCard;