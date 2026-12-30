import Cart from "../models/cart.model.js"
import asyncHandler from "../utils/asyncHandler.js"
import ApiError from "../utils/ApiError.js"
import Product from "../models/product.model.js"
import ApiResponse from "../utils/ApiResponse.js"

const addToCart = asyncHandler(async (req, res) => {

    const { productId, quantity } = req.body
    const user = req.user
    if (!productId) {
        throw new ApiError(400, "All feilds are required!")
    }
    const requestedQuantity = quantity ?? 1
    if (!Number.isInteger(requestedQuantity) || requestedQuantity <= 0) {
        throw new ApiError(400, "Invalid quantity")
    }

    const product = await Product.findById(productId)
    if (!product || !product.isActive || product.stock <= 0) {
        throw new ApiError(400, "product not available")
    }
    if (requestedQuantity > product.stock) {
        throw new ApiError(400, "Insufficient stock")
    }
    const cartExist = await Cart.findOne({
        user: user?._id
    })
    let cart;
    if (!cartExist) {
        cart = await Cart.create({
            user: user._id,
            items: [
                {
                    product: product._id,
                    quantity: requestedQuantity,
                    price: product.price
                }
            ],
            totalPrice: product.price * requestedQuantity
        })

        res.status(201).json(
            new ApiResponse(201, cart, "cart created and product added!")
        )
    }
    else {
        const productExist = cartExist.items.find(item => item.product.equals(product._id))
        if (productExist) {
            productExist.quantity += requestedQuantity
            if (productExist.quantity > product.stock) {
                throw new ApiError(400, "stock is unavailable")
            }
            cartExist.totalPrice += productExist.price * requestedQuantity
            cart = await cartExist.save()
        } else {

            cartExist.items.push(
                {
                    product: product._id,
                    quantity: requestedQuantity,
                    price: product.price
                }
            )
            cartExist.totalPrice += product.price * requestedQuantity

            cart = await cartExist.save()
            // cart = await Cart.findOneAndUpdate(
            //     { user: user._id },
            //     {
            //         items: [...cartExist.items, { product: product._id, quantity: requestedQuantity, price: product.price }],
            //         totalPrice: cartExist.totalPrice + product.price * requestedQuantity
            //     }
            // )
        }
        res.status(200).json(
            new ApiResponse(200, cart, "product added to cart!")
        )
    }

})

const removeFromCart = asyncHandler( async (req,res) => {
    
    const {productId} = req.body
    const userId = req.user?._id
    if (!productId) {
        throw new ApiError(400, "All feilds required!")
    }
    const cart = await Cart.findOne({user: userId})
    if (!cart) {
        throw new ApiError(404, "Cart does not exist!")
    }
    const product = cart.items.find( item => item.product.equals(productId))
    if (!product) {
        throw new ApiError(404,"product not found!")
    }
    cart.items = cart.items.filter( item => !item.product.equals(product.product))
    cart.totalPrice = cart.items.reduce((total,currentItem) => total + currentItem.price * currentItem.quantity,0)
    await cart.save()

    res.status(200).json(
        new ApiResponse(200,cart,"cart item removed successfully")
    )
    
})

const getCart = asyncHandler( async (req,res) => {
    const userId = req.user._id
    let cart;
    cart = await Cart.findOne({user: userId}).populate("items.product")
    if (!cart) {
        return res.status(200).json(
            new ApiResponse(200, {
                items: [],
                totalPrice: 0
            }, "cart fetched successfully")
        )
    }
    res.status(200).json(
        new ApiResponse(200,cart,"cart fetched successfully")
    )
})

export {
    addToCart,
    removeFromCart,
    getCart
}