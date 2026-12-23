import mongoose from "mongoose";
import bcrypt from "bcryptjs"
import { type } from "node:os";

const userSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            required: true,
            trim: true,
            lowercase: true
        },
        email: {
            type: String,
            required: true,
            unique: true,
            trim: true,
            lowercase: true
        },
        password: {
            type: String,
            required: true,
            select: false
        },
        phone: {
            type: String,

        },
        addresses: [
            {
                fullName: {
                    type: String,
                    required: true
                },
                phone: {
                    type: String,
                    required: true
                },
                street: {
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
                country: {
                    type: String,
                    default: "india"
                },
                pincode: {
                    type: String,
                    required: true
                },
                isDefault: {
                    type: Boolean,
                    default: false
                }
            }
        ],
        role: {
            type: String,
            enum: ["user", "admin"],
            default: "user"
        },
        avatar: {
            type: String
        },
        hashedRefreshToken: {
            type: String,
            unique: true
        }
    },
    { timestamps: true })

userSchema.pre("save",async function (){
    if (!this.isModified("password")) return;
    this.password = await bcrypt.hash(this.password,12)
})

const User = mongoose.model("user", userSchema);

export default User