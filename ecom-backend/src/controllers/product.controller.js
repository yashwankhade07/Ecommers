import Product from "../models/product.model.js"
import Category from "../models/category.model.js"
import ApiError from "../utils/ApiError.js"
import asyncHandler from "../utils/asyncHandler.js"
import ApiResponse from "../utils/ApiResponse.js"
import mongoose from "mongoose"

const createProduct = asyncHandler(async (req, res) => {
    // 1.get data
    // 2. category exists
    // 3.create Product
    // 4.response

    const { name, description, price, discount, category, stock } = req.body

    if (
        !name ||
        !description ||
        price === undefined ||
        price === null ||
        discount === undefined ||
        discount === null ||
        !category ||
        stock === null
    ) {
        throw new ApiError(400, "All fields are required!");
    }

    const decodedCategory = await Category.findOne({
        name: category
    })
    if (!decodedCategory) {
        throw new ApiError(404, "category does not exist")
    }

    const product = await Product.create(
        {
            name: name,
            description: description,
            price: price,
            discount: discount,
            category: decodedCategory._id,
            stock: stock
        }
    )
    await product.populate("category", "name")

    res.status(201).json(
        new ApiResponse(201, product, "product created successfully")
    )

})
const getAllProducts = asyncHandler(async (req, res) => {
    const products = await Product.find().populate("category", "name").limit(10)

    res.status(200).json(
        new ApiResponse(
            200,
            products,
            "products fetched successfully!"
        )
    )
})
const getProductById = asyncHandler(async (req, res) => {
    const productId = req.params.id
    if (!mongoose.Types.ObjectId.isValid(productId)) {
        throw new ApiError(400, "Invalid product ID");
    }
    const product = await Product.findById(productId).populate("category", "name")
    if (!product) {
        throw new ApiError(404, "product not found")
    }
    res.status(200).json(
        new ApiResponse(200, product, "product found successfully!")
    )
})
const deleteProduct = asyncHandler(async (req, res) => {
    const productId = req.params.id
    const deleted = await Product.findByIdAndDelete(productId)
    if (!deleted) {
        throw new ApiError(404, "Product not found");
    }
    res.status(200).json(
        new ApiResponse(200, deleted, "product deleted successfully")
    )
})
const softDeleteProduct = asyncHandler(async (req, res) => {
    const productId = req.params.id
    const updatedProduct = await Product.findByIdAndUpdate(
        productId,
        {
            isActive: false
        },
        {
            new: true
        }
    )
    if (!updatedProduct) {
        throw new ApiError(404, "product Not found!")
    }
    res.status(200).json(
        new ApiResponse(200, updatedProduct, "product deleted softly!")
    )
})
const createCategory = asyncHandler(async (req, res) => {
    const { name } = req.body
    if (!name) {
        throw new ApiError(400, "category Name required!")
    }
    const isExists = await Category.findOne({
        name: name
    })
    if (isExists) {
        throw new ApiError(409, "category already exists")
    }
    const category = await Category.create({
        name: name
    })
    res.status(201).json(
        new ApiResponse(201, category, "category created successfully!")
    )
})
const updateProduct = asyncHandler(async (req, res) => {
    const productId = req.params.id
    if (!mongoose.Types.ObjectId.isValid(productId)) {
        throw new ApiError(400, "Invalid product ID");
    }
    const { name, description, price, discount, stock } = req.body
    const product = await Product.findById(productId)
    if (!product) {
        throw new ApiError(404, "product not found")
    }
    if (name !== undefined) {
        product.name = name
    }
    if (description !== undefined) {
        product.description = description
    }
    if (price !== undefined) {
        product.price = price
    }
    if (discount !== undefined) {
        product.discount = discount
    }
    if (stock !== undefined) {
        product.stock = stock
    }
    await product.save()

    res.status(200).json(
        new ApiResponse(200, product, "product updated successfully")
    )
})

export {
    createProduct,
    getAllProducts,
    getProductById,
    createCategory,
    deleteProduct,
    softDeleteProduct,
    updateProduct
}