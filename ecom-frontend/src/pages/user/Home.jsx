import React from "react";
import ProductCard from "../../components/ProductCard";
import "./Home.css";

const Home = () => {

    // Temporary categories
    const categories = [
        { id: 1, name: "Electronics", icon: "💻" },
        { id: 2, name: "Fashion", icon: "👕" },
        { id: 3, name: "Accessories", icon: "⌚" },
        { id: 4, name: "Lifestyle", icon: "🎒" }
    ];

    // Temporary featured products
    const featuredProducts = [
        {
            _id: 1,
            name: "Wireless Headphones",
            price: 1999,
            discount: 15,
            image: "https://placehold.co/300x250",
            category: "Electronics"
        },
        {
            _id: 2,
            name: "Smart Watch",
            price: 2499,
            discount: 10,
            image: "https://placehold.co/300x250",
            category: "Accessories"
        },
        {
            _id: 3,
            name: "Running Shoes",
            price: 1599,
            discount: 20,
            image: "https://placehold.co/300x250",
            category: "Fashion"
        },
        {
            _id: 4,
            name: "Travel Backpack",
            price: 999,
            discount: 5,
            image: "https://placehold.co/300x250",
            category: "Lifestyle"
        }
    ];

    // Temporary latest products
    const latestProducts = [
        {
            _id: 5,
            name: "Bluetooth Speaker",
            price: 1499,
            discount: 10,
            image: "https://placehold.co/300x250",
            category: "Electronics"
        },
        {
            _id: 6,
            name: "Casual T-Shirt",
            price: 799,
            discount: 5,
            image: "https://placehold.co/300x250",
            category: "Fashion"
        },
        {
            _id: 7,
            name: "Leather Wallet",
            price: 599,
            discount: 10,
            image: "https://placehold.co/300x250",
            category: "Accessories"
        },
        {
            _id: 8,
            name: "Laptop Bag",
            price: 1299,
            discount: 15,
            image: "https://placehold.co/300x250",
            category: "Lifestyle"
        }
    ];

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

                    {featuredProducts.map((product) => (
                        <ProductCard
                            key={product._id}
                            product={product}
                        />
                    ))}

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

                    {latestProducts.map((product) => (
                        <ProductCard
                            key={product._id}
                            product={product}
                        />
                    ))}

                </div>

            </section>

        </div>
    );
};

export default Home;