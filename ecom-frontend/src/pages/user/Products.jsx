import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../../components/ProductCard";
import "./Products.css";

const Products = ({ API_URL }) => {

    const api = axios.create({
        baseURL: API_URL || import.meta.env.VITE_API_URL || "http://localhost:3000/api/v1",
        withCredentials: true
    });

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [sort, setSort] = useState("default");

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                setError("");
                const res = await api.get("/product/all-products");
                if (res.data?.success && Array.isArray(res.data.data)) {
                    const activeProducts = res.data.data.filter(
                        (p) => p.isActive !== false
                    );
                    setProducts(activeProducts);
                }
            } catch (err) {
                console.error("Failed to fetch products:", err);
                setError(
                    err.response?.data?.message || "Failed to load products."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    const getCategoryName = (product) =>
        typeof product.category === "object"
            ? product.category?.name || ""
            : product.category || "";

    const categoryOptions = Array.from(
        new Set(products.map(getCategoryName).filter(Boolean))
    );

    // Filter products
    let filteredProducts = products.filter((product) => {

        const matchesSearch = product.name
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesCategory =
            category === "All" || getCategoryName(product) === category;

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
                        {categoryOptions.map((cat) => (
                            <option key={cat} value={cat}>
                                {cat}
                            </option>
                        ))}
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

                {loading ? (

                    <div className="no-products">
                        <h3>Loading products...</h3>
                    </div>

                ) : error ? (

                    <div className="no-products">
                        <h3>{error}</h3>
                    </div>

                ) : filteredProducts.length > 0 ? (

                    filteredProducts.map((product) => (
                        <ProductCard
                            key={product._id}
                            product={product}
                            API_URL={API_URL}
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