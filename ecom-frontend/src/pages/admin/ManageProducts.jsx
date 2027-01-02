import React, { useEffect, useState } from "react";
import axios from "axios";
import "./ManageProducts.css";

const ManageProducts = ({ API_URL }) => {

    const api = axios.create({
        baseURL: API_URL || import.meta.env.VITE_API_URL || "http://localhost:3000/api/v1",
        withCredentials: true
    });

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [imageFile, setImageFile] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    const [showForm, setShowForm] = useState(false);
    const [editId, setEditId] = useState(null);

    const [formData, setFormData] = useState({
        name: "",
        description: "",
        price: "",
        discount: "",
        stock: "",
        category: ""
    });

    const getCategoryName = (category) =>
        typeof category === "object" ? category?.name || "" : category || "";

    const fetchProducts = async () => {
        try {
            setLoading(true);
            setError("");
            const res = await api.get("/product/all-products");
            if (res.data?.success && Array.isArray(res.data.data)) {
                setProducts(res.data.data);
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

    useEffect(() => {
        fetchProducts();
    }, []);

    // Handle Input Changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    // Open Create Form
    const handleCreate = () => {
        setEditId(null);
        setImageFile(null);

        setFormData({
            name: "",
            description: "",
            price: "",
            discount: "",
            stock: "",
            category: ""
        });

        setShowForm(true);
    };

    // Open Update Form
    const handleEdit = (product) => {
        setEditId(product._id);
        setImageFile(null);

        setFormData({
            name: product.name,
            description: product.description || "",
            price: product.price,
            discount: product.discount,
            stock: product.stock,
            category: getCategoryName(product.category)
        });

        setShowForm(true);
    };

    // Create / Update Product
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setSubmitting(true);
            setError("");

            if (editId) {
                const payload = {
                    name: formData.name,
                    description: formData.description,
                    price: Number(formData.price),
                    discount: formData.discount === "" ? 0 : Number(formData.discount),
                    stock: Number(formData.stock)
                };

                const res = await api.patch(`/product/update/${editId}`, payload);
                if (res.data?.success && res.data.data) {
                    const updated = res.data.data;
                    setProducts((prev) =>
                        prev.map((product) =>
                            product._id === editId
                                ? {
                                      ...product,
                                      ...updated,
                                      category: product.category
                                  }
                                : product
                        )
                    );
                }
            } else {
                if (!imageFile) {
                    alert("Please select a product image.");
                    return;
                }

                const payload = new FormData();
                payload.append("name", formData.name);
                payload.append("description", formData.description);
                payload.append("price", Number(formData.price));
                payload.append(
                    "discount",
                    formData.discount === "" ? 0 : Number(formData.discount)
                );
                payload.append("stock", Number(formData.stock));
                payload.append("category", formData.category);
                payload.append("image", imageFile);

                const res = await api.post("/product/create-product", payload);
                if (res.data?.success && res.data.data) {
                    setProducts((prev) => [...prev, res.data.data]);
                }
            }

            setShowForm(false);
            setImageFile(null);
        } catch (err) {
            console.error("Failed to save product:", err);
            alert(err.response?.data?.message || "Failed to save product.");
        } finally {
            setSubmitting(false);
        }
    };

    // Hard Delete Product
    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if (!confirmDelete) return;

        try {
            const res = await api.delete(`/product/${id}`);
            if (res.data?.success) {
                setProducts((prev) =>
                    prev.filter((product) => product._id !== id)
                );
            }
        } catch (err) {
            console.error("Failed to delete product:", err);
            alert(err.response?.data?.message || "Failed to delete product.");
        }
    };

    // Soft Delete Product (sets isActive: false)
    const handleToggleStatus = async (id) => {
        try {
            const res = await api.patch(`/product/${id}`);
            if (res.data?.success && res.data.data) {
                setProducts((prev) =>
                    prev.map((product) =>
                        product._id === id
                            ? {
                                  ...product,
                                  isActive: res.data.data.isActive
                              }
                            : product
                    )
                );
            }
        } catch (err) {
            console.error("Failed to deactivate product:", err);
            alert(err.response?.data?.message || "Failed to update product status.");
        }
    };

    return (
        <div className="manage-products">

            {/* Header */}
            <div className="products-header">

                <div>
                    {/* <h1>Products</h1>
                    <p>Manage your store products</p> */}
                </div>

                <button
                    className="create-product-btn"
                    onClick={handleCreate}
                >
                    + Add Product
                </button>

            </div>


            {/* Product Table */}
            <div className="products-table-container">

                <table className="products-table">

                    <thead>
                        <tr>
                            <th>Product Name</th>
                            <th>Price</th>
                            <th>Discount</th>
                            <th>Stock</th>
                            <th>Category</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        {loading ? (
                            <tr>
                                <td colSpan="7" style={{ textAlign: "center" }}>
                                    Loading products...
                                </td>
                            </tr>
                        ) : error ? (
                            <tr>
                                <td colSpan="7" style={{ textAlign: "center", color: "#dc2626" }}>
                                    {error}
                                </td>
                            </tr>
                        ) : products.length === 0 ? (
                            <tr>
                                <td colSpan="7" style={{ textAlign: "center" }}>
                                    No products found.
                                </td>
                            </tr>
                        ) : products.map((product) => (

                            <tr key={product._id}>

                                <td>{product.name}</td>

                                <td>₹{product.price}</td>

                                <td>{product.discount}%</td>

                                <td>{product.stock}</td>

                                <td>{getCategoryName(product.category)}</td>

                                <td>
                                    <span className={
                                        product.isActive
                                            ? "product-active"
                                            : "product-inactive"
                                    }>
                                        {product.isActive ? "Active" : "Inactive"}
                                    </span>
                                </td>

                                <td className="product-actions">

                                    <button
                                        className="edit-btn"
                                        onClick={() => handleEdit(product)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="status-btn"
                                        onClick={() => handleToggleStatus(product._id)}
                                        disabled={!product.isActive}
                                    >
                                        {product.isActive ? "Deactivate" : "Inactive"}
                                    </button>

                                    <button
                                        className="delete-btn"
                                        onClick={() => handleDelete(product._id)}
                                    >
                                        Delete
                                    </button>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>


            {/* Create / Update Modal */}
            {showForm && (

                <div className="product-modal-overlay">

                    <div className="product-modal">

                        <div className="modal-header">

                            <h2>
                                {editId ? "Update Product" : "Create Product"}
                            </h2>

                            <button onClick={() => setShowForm(false)}>
                                ✕
                            </button>

                        </div>

                        <form onSubmit={handleSubmit}>

                            <label>Product Name</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />

                            <label>Description</label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                required
                            />

                            <label>Price</label>
                            <input
                                type="number"
                                name="price"
                                value={formData.price}
                                onChange={handleChange}
                                min="0"
                                required
                            />

                            <label>Discount (%)</label>
                            <input
                                type="number"
                                name="discount"
                                value={formData.discount}
                                onChange={handleChange}
                                min="0"
                                max="100"
                                required
                            />

                            <label>Stock</label>
                            <input
                                type="number"
                                name="stock"
                                value={formData.stock}
                                onChange={handleChange}
                                min="0"
                                required
                            />

                            {!editId && (
                                <>
                                    <label>Category</label>
                                    <input
                                        type="text"
                                        name="category"
                                        value={formData.category}
                                        onChange={handleChange}
                                        required
                                    />

                                    <label>Product Image</label>
                                    <input
                                        type="file"
                                        name="image"
                                        accept="image/*"
                                        onChange={(e) =>
                                            setImageFile(e.target.files?.[0] || null)
                                        }
                                        required
                                    />
                                </>
                            )}

                            <div className="modal-actions">

                                <button
                                    type="button"
                                    className="cancel-btn"
                                    onClick={() => setShowForm(false)}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="save-btn"
                                    disabled={submitting}
                                >
                                    {submitting
                                        ? "Saving..."
                                        : editId
                                            ? "Update Product"
                                            : "Create Product"}
                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            )}

        </div>
    );
};

export default ManageProducts;