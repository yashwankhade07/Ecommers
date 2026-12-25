import React, { useState } from "react";
import "./ManageProducts.css";

const ManageProducts = () => {

    const [products, setProducts] = useState([
        {
            _id: "1",
            name: "Wireless Headphones",
            price: 1999,
            discount: 10,
            stock: 25,
            category: "Electronics",
            isActive: true
        },
        {
            _id: "2",
            name: "Smart Watch",
            price: 2499,
            discount: 15,
            stock: 12,
            category: "Accessories",
            isActive: true
        },
        {
            _id: "3",
            name: "Running Shoes",
            price: 1599,
            discount: 5,
            stock: 0,
            category: "Fashion",
            isActive: false
        }
    ]);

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

        setFormData({
            name: product.name,
            description: product.description || "",
            price: product.price,
            discount: product.discount,
            stock: product.stock,
            category: product.category
        });

        setShowForm(true);
    };

    // Create / Update Product
    const handleSubmit = (e) => {
        e.preventDefault();

        if (editId) {

            setProducts(products.map((product) =>
                product._id === editId
                    ? { ...product, ...formData }
                    : product
            ));

        } else {

            const newProduct = {
                _id: Date.now().toString(),
                ...formData,
                isActive: true
            };

            setProducts([...products, newProduct]);
        }

        setShowForm(false);
    };

    // Delete Product (Soft Delete Simulation)
    const handleDelete = (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if (!confirmDelete) return;

        setProducts(products.map((product) =>
            product._id === id
                ? { ...product, isActive: false }
                : product
        ));
    };

    // Toggle Product Status
    const handleToggleStatus = (id) => {

        setProducts(products.map((product) =>
            product._id === id
                ? { ...product, isActive: !product.isActive }
                : product
        ));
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

                        {products.map((product) => (

                            <tr key={product._id}>

                                <td>{product.name}</td>

                                <td>₹{product.price}</td>

                                <td>{product.discount}%</td>

                                <td>{product.stock}</td>

                                <td>{product.category}</td>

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
                                    >
                                        {product.isActive ? "Deactivate" : "Activate"}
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

                            <label>Category</label>
                            <input
                                type="text"
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                required
                            />

                            <div className="modal-actions">

                                <button
                                    type="button"
                                    className="cancel-btn"
                                    onClick={() => setShowForm(false)}
                                >
                                    Cancel
                                </button>

                                <button type="submit" className="save-btn">
                                    {editId ? "Update Product" : "Create Product"}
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