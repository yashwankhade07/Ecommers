import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        order: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Order",
            required: true
        },
        paymentMethod: {
            type: String,
            enum : ["COD","ONLINE"],
            default: "ONLINE",
            required: true
        },
        currency: {
            type: String,
            default: "INR"
        },
        amount:{
            type: Number,
            required: true,
            min: 0
        },
        razorpayOrderId: {
            type: String
        },
        razorpayPaymentId: {
            type: String
        },
        razorpaySignature: {
            type: String
        },
        status: {
            type: String,
            required: true,
            enum: ["pending","paid","failed","refunded"],
            default: "pending"
        }
    },
    {timestamps:true}
)

const Payment = mongoose.model("Payment",paymentSchema)

export default Payment