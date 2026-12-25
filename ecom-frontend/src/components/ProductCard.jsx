import React from "react";
import "./ProductCard.css";

const ProductCard = ({ product }) => {

    return (
        <div className="product-card">

            <div className="product-image">
                <img src={product.image} alt={product.name} />

                <span className="discount-badge">
                    {product.discount}% OFF
                </span>
            </div>

            <div className="product-info">

                <span className="product-category">
                    {product.category}
                </span>

                <h3>{product.name}</h3>

                <div className="product-price">
                    <span>₹{product.price}</span>
                </div>

                <button className="add-cart-btn">
                    Add to Cart
                </button>

            </div>

        </div>
    );
};

export default ProductCard;