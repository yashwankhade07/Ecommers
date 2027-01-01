import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        items: [
            {
                product: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "Product",
                    required: true
                },
                productImage: {
                    type: String
                },
                name: {
                    type: String,
                    required: true
                },
                price: {
                    type: Number,
                    min: 0, 
                    required: true
                },
                quantity: {
                    type: Number,
                    required: true,
                    min: 1
                },
                subTotal: {
                    type: Number,
                    required: true,
                    min: 0
                }
                
            }
        ],
        shippingAddress: {
            fullName: {
                type: String,
                required: true
            },
            phone: {
                type: String,
                required: true
            },
            address: {
                type: String,
                required: true
            },
            city: {
                type: String,
                required: true
            },
            state: {
                type: String,
                required: true
            },
            pincode: {
                type: String,
                required: true
            },
            country: {
                type: String,
                default: "India"
            }
        },
        paymentMethod: {
            type: String,
            enum: ["COD","ONLINE"],
            required: true
        },
        paymentStatus: {
            type: String,
            required: true,
            enum: ["pending","paid","failed","refunded"],
            default: "pending"
        },
        orderStatus: {
            type: String,
            required: true,
            enum: ["pending","cancelled","confirmed","processing","shipped","delivered"],
            default: "pending"
        },
        totalAmount: {
            type: Number,
            required: true,
            min: 0
        },
        orderType: {
            type: String,
            enum: ["single","cart"],
            default: "single"
        }
    },
    {timestamps: true}
)

const Order = mongoose.model("Order",orderSchema)

export default Order