import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            lowercase: true,
            trim: true,
            required: true
        },
        description: {
            type: String,
        },
        image: {
            type: {
                url: {
                    type: String,
                    required: true
                },
                public_id: {
                    type: String,
                    required: true
                }
            },
            required: true
        },
        price: {
            type: Number,
            min: 0,
            required: true
        },
        discount: {
            type: Number,
            default: 0,
            min: 0,
            max: 100
        },
        stock: {
            type: Number,
            required: true
        },
        isActive: {
            type: Boolean,
            default: true
        },
        category: {
            type: mongoose.Schema.ObjectId,
            ref: "Category"
        }
    },
    { timestamps: true }
)

const Product = mongoose.model("Product", productSchema)

export default Product