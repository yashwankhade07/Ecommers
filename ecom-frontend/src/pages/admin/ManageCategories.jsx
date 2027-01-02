import React, { useState } from "react";
import axios from "axios";
import "./ManageCategories.css";

const ManageCategories = ({ API_URL }) => {

    const api = axios.create({
        baseURL: API_URL || import.meta.env.VITE_API_URL || "http://localhost:3000/api/v1",
        withCredentials: true
    });

    const [categories, setCategories] = useState([
        {
            _id: "CAT001",
            name: "Electronics",
            description: "Electronic gadgets and devices",
            isActive: true
        },
        {
            _id: "CAT002",
            name: "Fashion",
            description: "Clothing and fashion accessories",
            isActive: true
        },
        {
            _id: "CAT003",
            name: "Accessories",
            description: "Daily use accessories",
            isActive: true
        },
        {
            _id: "CAT004",
            name: "Lifestyle",
            description: "Lifestyle and home products",
            isActive: false
        }
    ]);

    const [search, setSearch] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [editId, setEditId] = useState(null);

    const [formData, setFormData] = useState({
        name: "",
        description: ""
    });

    // Handle Input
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
            description: ""
        });

        setShowForm(true);
    };

    // Open Update Form
    const handleEdit = (category) => {

        setEditId(category._id);

        setFormData({
            name: category.name,
            description: category.description
        });

        setShowForm(true);
    };

    // Create / Update Category
    const handleSubmit = async (e) => {

        e.preventDefault();

        if (editId) {

            setCategories(categories.map((category) =>
                category._id === editId
                    ? { ...category, ...formData }
                    : category
            ));

            setShowForm(false);
        } else {
            try {
                const res = await api.post("/product/create-category", {
                    name: formData.name
                });

                if (res.data?.success && res.data.data) {
                    const created = res.data.data;
                    const newCategory = {
                        _id: created._id,
                        name: created.name,
                        description: formData.description || "",
                        isActive: created.isActive ?? true
                    };
                    setCategories((prev) => [...prev, newCategory]);
                    setShowForm(false);
                }
            } catch (error) {
                console.error("Failed to create category:", error);
                alert(
                    error.response?.data?.message || "Failed to create category."
                );
            }
        }
    };

    // Toggle Category Status
    const handleToggleStatus = (id) => {

        setCategories(categories.map((category) =>
            category._id === id
                ? { ...category, isActive: !category.isActive }
                : category
        ));

    };

    // Delete Category
    const handleDelete = (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this category?"
        );

        if (!confirmDelete) return;

        setCategories(categories.filter(
            (category) => category._id !== id
        ));

    };

    // Search Categories
    const filteredCategories = categories.filter((category) =>
        category.name.toLowerCase().includes(search.toLowerCase())
    );

    return (

        <div className="manage-categories">

            {/* Header */}
            <div className="categories-header">

                <div>
                    {/* <h1>Categories</h1>
                    <p>Manage your product categories</p> */}
                </div>

                <button
                    className="create-category-btn"
                    onClick={handleCreate}
                >
                    + Add Category
                </button>

            </div>


            {/* Statistics */}
            <div className="categories-stats">

                <div className="category-stat-card">
                    <p>Total Categories</p>
                    <h2>{categories.length}</h2>
                </div>

                <div className="category-stat-card">
                    <p>Active Categories</p>
                    <h2>
                        {categories.filter(c => c.isActive).length}
                    </h2>
                </div>

                <div className="category-stat-card">
                    <p>Inactive Categories</p>
                    <h2>
                        {categories.filter(c => !c.isActive).length}
                    </h2>
                </div>

            </div>


            {/* Search */}
            <div className="categories-search">

                <input
                    type="text"
                    placeholder="Search categories..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

            </div>


            {/* Categories Table */}
            <div className="categories-table-container">

                <table className="categories-table">

                    <thead>
                        <tr>
                            <th>Category ID</th>
                            <th>Category Name</th>
                            <th>Description</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        {filteredCategories.map((category) => (

                            <tr key={category._id}>

                                <td>{category._id}</td>

                                <td>{category.name}</td>

                                <td>{category.description}</td>

                                <td>
                                    <span className={
                                        category.isActive
                                            ? "category-active"
                                            : "category-inactive"
                                    }>
                                        {category.isActive ? "Active" : "Inactive"}
                                    </span>
                                </td>

                                <td className="category-actions">

                                    <button
                                        className="category-edit-btn"
                                        onClick={() => handleEdit(category)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="category-toggle-btn"
                                        onClick={() => handleToggleStatus(category._id)}
                                    >
                                        {category.isActive ? "Deactivate" : "Activate"}
                                    </button>

                                    <button
                                        className="category-delete-btn"
                                        onClick={() => handleDelete(category._id)}
                                    >
                                        Delete
                                    </button>

                                </td>

                            </tr>

                        ))}

                        {filteredCategories.length === 0 && (
                            <tr>
                                <td colSpan="5" className="no-categories">
                                    No categories found.
                                </td>
                            </tr>
                        )}

                    </tbody>

                </table>

            </div>


            {/* Create / Update Modal */}
            {showForm && (

                <div className="category-modal-overlay">

                    <div className="category-modal">

                        <div className="category-modal-header">

                            <h2>
                                {editId ? "Update Category" : "Create Category"}
                            </h2>

                            <button
                                onClick={() => setShowForm(false)}
                            >
                                ✕
                            </button>

                        </div>

                        <form onSubmit={handleSubmit}>

                            <label>Category Name</label>

                            <input
                                type="text"
                                name="name"
                                placeholder="Enter category name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />

                            <label>Description</label>

                            <textarea
                                name="description"
                                placeholder="Enter category description (optional)"
                                value={formData.description}
                                onChange={handleChange}
                            />

                            <div className="category-modal-actions">

                                <button
                                    type="button"
                                    className="category-cancel-btn"
                                    onClick={() => setShowForm(false)}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="category-save-btn"
                                >
                                    {editId ? "Update Category" : "Create Category"}
                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            )}

        </div>
    );
};

export default ManageCategories;