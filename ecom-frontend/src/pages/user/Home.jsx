import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../../components/ProductCard";
import "./Home.css";

const Home = ({ API_URL }) => {

    const api = axios.create({
        baseURL: API_URL || import.meta.env.VITE_API_URL || "http://localhost:3000/api/v1",
        withCredentials: true
    });

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    // Temporary categories
    const categories = [
        { id: 1, name: "Electronics", icon: "💻" },
        { id: 2, name: "Fashion", icon: "👕" },
        { id: 3, name: "Accessories", icon: "⌚" },
        { id: 4, name: "Lifestyle", icon: "🎒" }
    ];

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                const res = await api.get("/product/all-products");
                if (res.data?.success && Array.isArray(res.data.data)) {
                    const activeProducts = res.data.data.filter(
                        (p) => p.isActive !== false
                    );
                    setProducts(activeProducts);
                }
            } catch (error) {
                console.error("Failed to fetch products:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    const featuredProducts = products.slice(0, 4);
    const latestProducts =
        products.length > 4 ? products.slice(4, 8) : products.slice(0, 4);

    return (
        <div className="home-page">

            {/* Hero Section */}
            <section className="home-hero">

                <div className="hero-text">
                    <span className="hero-label">NEW COLLECTION</span>

                    <h1>
                        Find Products <br />
                        You'll Love.
                    </h1>

                    <p>
                        Discover quality products at affordable prices.
                        Explore our collection and find something special.
                    </p>

                    <button className="hero-btn">
                        Explore Products →
                    </button>
                </div>

                <div className="hero-image">
                    <img
                        src="https://placehold.co/500x400"
                        alt="Shopping collection"
                    />
                </div>

            </section>


            {/* Categories Section */}
            <section className="home-categories">

                <div className="home-section-heading">
                    <div>
                        <h2>Shop by Category</h2>
                        <p>Explore products from your favourite categories.</p>
                    </div>
                </div>

                <div className="category-grid">

                    {categories.map((category) => (
                        <div className="home-category-card" key={category.id}>

                            <div className="category-icon">
                                {category.icon}
                            </div>

                            <h3>{category.name}</h3>

                            <span>Explore →</span>

                        </div>
                    ))}

                </div>

            </section>


            {/* Featured Products */}
            <section className="home-products">

                <div className="home-section-heading">

                    <div>
                        <h2>Featured Products</h2>
                        <p>Our popular picks for you.</p>
                    </div>

                    <button className="view-all-btn">
                        View All →
                    </button>

                </div>

                <div className="home-product-grid">

                    {loading ? (
                        <p>Loading products...</p>
                    ) : featuredProducts.length > 0 ? (
                        featuredProducts.map((product) => (
                            <ProductCard
                                key={product._id}
                                product={product}
                                API_URL={API_URL}
                            />
                        ))
                    ) : (
                        <p>No products available yet.</p>
                    )}

                </div>

            </section>


            {/* Promotional Banner */}
            <section className="home-promo">

                <div>
                    <span>LIMITED TIME OFFER</span>

                    <h2>
                        Upgrade Your Everyday.
                    </h2>

                    <p>
                        Discover selected products with exciting discounts.
                    </p>

                    <button className="promo-btn">
                        Shop Now →
                    </button>
                </div>

            </section>


            {/* Latest Products */}
            <section className="home-products">

                <div className="home-section-heading">

                    <div>
                        <h2>Recently Added</h2>
                        <p>Take a look at what's new in our store.</p>
                    </div>

                    <button className="view-all-btn">
                        View All →
                    </button>

                </div>

                <div className="home-product-grid">

                    {loading ? (
                        <p>Loading products...</p>
                    ) : latestProducts.length > 0 ? (
                        latestProducts.map((product) => (
                            <ProductCard
                                key={product._id}
                                product={product}
                                API_URL={API_URL}
                            />
                        ))
                    ) : (
                        <p>No products available yet.</p>
                    )}

                </div>

            </section>

        </div>
    );
};

export default Home;