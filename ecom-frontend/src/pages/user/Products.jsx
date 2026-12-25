import React, { useState } from "react";
import ProductCard from "../../components/ProductCard";
import "./Products.css";

const Products = () => {

    // Temporary product data
    const products = [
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
        },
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

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [sort, setSort] = useState("default");

    // Filter products
    let filteredProducts = products.filter((product) => {

        const matchesSearch = product.name
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesCategory =
            category === "All" || product.category === category;

        return matchesSearch && matchesCategory;
    });

    // Sort products
    if (sort === "low-to-high") {
        filteredProducts.sort((a, b) => a.price - b.price);
    }

    if (sort === "high-to-low") {
        filteredProducts.sort((a, b) => b.price - a.price);
    }

    return (
        <div className="products-page">

            {/* Page Heading */}
            <div className="products-heading">
                <div>
                    <h1>Our Products</h1>
                    <p>Explore our complete collection of products.</p>
                </div>

                <span>{filteredProducts.length} Products</span>
            </div>


            {/* Filters */}
            <div className="products-filter-section">

                <div className="products-search">
                    <input
                        type="text"
                        placeholder="Search products..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <div className="products-filters">

                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        <option value="All">All Categories</option>
                        <option value="Electronics">Electronics</option>
                        <option value="Fashion">Fashion</option>
                        <option value="Accessories">Accessories</option>
                        <option value="Lifestyle">Lifestyle</option>
                    </select>

                    <select
                        value={sort}
                        onChange={(e) => setSort(e.target.value)}
                    >
                        <option value="default">Sort By</option>
                        <option value="low-to-high">Price: Low to High</option>
                        <option value="high-to-low">Price: High to Low</option>
                    </select>

                </div>

            </div>


            {/* Product Grid */}
            <div className="products-grid">

                {filteredProducts.length > 0 ? (

                    filteredProducts.map((product) => (
                        <ProductCard
                            key={product._id}
                            product={product}
                        />
                    ))

                ) : (

                    <div className="no-products">
                        <h3>No products found</h3>
                        <p>Try changing your search or category filter.</p>
                    </div>

                )}

            </div>

        </div>
    );
};

export default Products;