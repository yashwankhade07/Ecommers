import User from "../models/user.model.js";
import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js"
import ApiError from "../utils/ApiError.js"
import { generateAccessToken, generateRefreshToken, hashToken } from "../utils/generateTokens.js"
import bcrypt from "bcryptjs"

const registerUser = asyncHandler(async (req, res) => {

    // req.body ->> data
    // check exists in db or not
    // create new user
    // send res

    const { username, email, password, role } = req.body

    if (!username || !password || !email) {
        throw new ApiError(400, "All feilds required")
    }
    const exists = await User.findOne(
        {
            $or: [{ email }, { username }]
        }
    )
    if (exists) {
        throw new ApiError(409, "user already exists")
    }

    const user = await User.create({
        username: username,
        email: email,
        password: password,
        role: role || "user"
    })
    res.status(201).json(
        new ApiResponse(201,
            { user },
            "user created successfully"
        )
    )
})
const loginUser = asyncHandler(async (req, res) => {

    const { email, password } = req.body
    if (!email || !password) {
        throw new ApiError(400,"Invalid email or password")
    }

    const user = await User.findOne({
        email
    }).select("+password")
    if (!user) {
        throw new ApiError(401,"Invaliid credentials")
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.password)
    if (!isPasswordCorrect) {
        throw new ApiError(401,"Invalid credentials")
    }

    const accessToken = generateAccessToken(user._id, user.role)
    const refreshToken = generateRefreshToken(user._id, user.role)
    const hashedRefreshToken = hashToken(refreshToken)

    await User.findOneAndUpdate({
        email: user.email
    },
        {
            hashedRefreshToken: hashedRefreshToken
        }
    )

    res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict"
    })
    res.cookie("accessToken", accessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict"
    })
    res.status(200).json(
        new ApiResponse(200, {
            user: {
                username: user.username,
                email: user.email,
                role: user.role
            },
            accessToken: accessToken
        })
    )


})
const logoutUser = asyncHandler(async (req, res) => {
    await User.findByIdAndUpdate(
        req.user._id,
        {
            $set: {
                hashedRefreshToken: undefined
            }

        },
        {
            returnDocument: "after"
        }

    )

    const options = {
        httpOnly: true,
        secure: true
    }

    return res
        .status(200)
        .clearCookie("accessToken", options)
        .clearCookie("refreshToken", options)
        .json(new ApiResponse(200, {}, "User Logged Out"))
})
const getCurrentUser = asyncHandler(async (req,res) => {
    const user = await User.findById(req.user._id).select("-password -hashedRefreshToken")
    if (!user) {
        throw new ApiError(404,"user not find!")
    }
    res.status(200).json(
        new ApiResponse(200,user,"user successfully fetched!")
    )
})
const addUserAddress = asyncHandler(async (req,res) => {
    const { fullName, phone, street, city, state, country, pincode } = req.body
    if (!fullName || !phone || !street || !city || !state || !country || !pincode) {
        throw new ApiError(400, "All fields are required!")
   }
    const user = await User.findById(req.user._id)

    user.addresses.push({
        fullName,
        phone,
        street,
        city,
        state,
        country,
        pincode
    })
    await user.save()
    res.status(201).json(
        new ApiResponse(201,{
        address: user.addresses[user.addresses.length - 1]
            },
        "address created successfully"
        )
    )


})
export {
    registerUser,
    loginUser,
    logoutUser,
    getCurrentUser,
    addUserAddress
}