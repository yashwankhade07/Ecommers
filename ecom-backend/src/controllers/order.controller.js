import Order from "../models/order.model.js";
import Product from "../models/product.model.js"
import Payment from "../models/payment.model.js"
import ApiResponse from "../utils/ApiResponse.js"
import asyncHandler from "../utils/asyncHandler.js"
import mongoose from "mongoose";
import ApiError from "../utils/ApiError.js"
import User from "../models/user.model.js";
const createOrder = asyncHandler(async (req, res) => {
    // WORK ON SHIPPING ADDRESS
    const { orderType } = req.body
    const user = req.user
    if (orderType === "single") {
        const { productId, quantity, paymentMethod } = req.body
        if (!productId || !paymentMethod || !quantity) {
            throw new ApiError(400, "required fields unavailable");
        }
        const session = await mongoose.startSession();

        try {
            session.startTransaction();

            // 1. Update product stock
            // 2. Create order
            // 3. Other database operations
            const product = await Product.findOneAndUpdate(
                {
                    _id: productId,
                    stock: {
                        $gte: quantity ?? 1
                    },
                    isActive: true
                },
                {
                    $inc: {
                        stock: -quantity
                    }
                },
                {
                    returnDocument: 'after',
                    session
                }
            )

            if (!product) {
                throw new ApiError(404, "product not available!")
            }

            const order = new Order({
                user: user?._id,
                items: [
                    {
                        product: product._id,
                        productImage: product.image,
                        name: product.name,
                        price: product.price,
                        quantity: quantity,
                        subTotal: product.price * quantity
                    }
                ],
                shippingAddress: user.addresses[0],
                paymentMethod: paymentMethod,
                paymentStatus: "pending",
                orderStatus: paymentMethod === "COD" ? "confirmed" : "pending",
                orderType: "single"
            })
            await order.save({ session })
            const payment = new Payment(
                {
                    user: user._id,
                    order: order._id,
                    paymentMethod: paymentMethod,
                    status: "pending",
                    amount: order.items[0].subTotal
                }
            )
            await payment.save({ session })

            await session.commitTransaction();

            return res.status(201).json(
                new ApiResponse(201, order, "order created successfully")
            )

        } catch (error) {
            console.error("CREATE ORDER ERROR:", error);
            await session.abortTransaction();

            if (error instanceof ApiError) {
                throw error;
            }

            throw new ApiError(500, "Internal server error!");

        } finally {

            await session.endSession();

        }

    }
    const { items, paymentMethod } = req.body
    const session = await mongoose.startSession();
    try {
        session.startTransaction();
        const productIds = items.map((item) => item.product)
        const products = await Product.find({
            _id: { $in: productIds }
        }).session(session);
        const orderItems = items.map((item) => {
            const product = products.find(
                (product) => product._id.toString() === item.product
            )
            if (!product) {
                throw new ApiError(404, "product not found")
            }
            if (item.quantity > product.stock) {
                throw new ApiError(400, `Insufficient stock for ${product.name}`);
            }
            return {
                product: product._id,
                productImage: product.image,
                name: product.name,
                price: product.price,
                quantity: item.quantity,
                subTotal: product.price * item.quantity
                // product: product._id,
                // quantity: item.quantity,
                // price: product.price
            }
        })
        let totalAmount = 0;
        for (const item of orderItems) {
            const product = await Product.findOneAndUpdate(
                {
                    _id: item.product,
                    stock: { $gte: item.quantity }
                },
                { $inc: { stock: -item.quantity } },
                {
                    returnDocument: 'after',
                    session
                }
            )
            totalAmount += product.price * item.quantity
        }
        const order = new Order({
            user: user._id,
            items: orderItems,
            shippingAddress: user.addresses[0],
            paymentMethod: paymentMethod,
            paymentStatus: "pending",
            orderStatus: paymentMethod === "COD" ? "confirmed" : "pending",
            orderType: "cart",
            totalAmount: totalAmount
        })
        await order.save({ session })
        const payment = new Payment(
            {
                user: user._id,
                order: order._id,
                paymentMethod: paymentMethod,
                status: "pending",
                amount: totalAmount
            }
        )
        await payment.save({ session })

        await session.commitTransaction();
        return res.status(201).json(
            new ApiResponse(201, order, "order creation successful")
        )
    } catch (error) {
        console.error("CREATE ORDER ERROR:", error);
        await session.abortTransaction();

        if (error instanceof ApiError) {
            throw error;
        }

        throw new ApiError(500, "Internal server error!");

    } finally {

        await session.endSession();

    }
})

const getAllOrders = asyncHandler( async (req,res) => {
    const orders = await Order.find()
    return res.status(200).json(
        new ApiResponse(200,"orders fetching successful")
    )
})
const getOrderById = asyncHandler(async (req,res) => {
    const id = req.params.orderId
    if (!id) {
        throw new ApiError(400,"id not available")
    }
    const order = await Order.findById(id)
    if (!order) {
        throw new ApiError(404,"order not found")
    }
    return res.status(200).json(
        new ApiResponse(200,order,"order fetched successfully")
    )
})
const getMyOrders = asyncHandler(async (req,res) => {
    const orders = await Order.find({
        user: req.user._id
    }).sort({ createdAt: -1 })

    res.status(200).json(
        new ApiResponse(200,orders,"all orders fetched!")
    )
})

export {
    createOrder,
    getAllOrders,
    getOrderById,
    getMyOrders
}

// direct order Backend algorithm:
// 1. Get product ID and quantity.
// 2. Find product in MongoDB.
// 3. Check product availability.
// 4. Check stock.
// 5. Fetch delivery address.
// 6. Calculate final price.
// 7. Create Order.
// 8. Return order information.


// order cart Backend algorithm:
// 1. Get customer's cart.
// 2. Validate cart items.
// 3. Check product availability and stock.
// 4. Fetch delivery address.
// 5. Calculate total amount.
// 6. Create Order.
// 7. Return order information.