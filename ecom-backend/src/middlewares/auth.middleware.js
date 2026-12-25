import jwt from "jsonwebtoken"
import User from "../models/user.model.js"
import ApiError from "../utils/ApiError.js"
import asyncHandler from "../utils/asyncHandler.js"

async function verifyJWT(req, res, next) {

    const accessToken = req.cookies?.accessToken
    if (!accessToken) {
        throw new ApiError(401, "Unauthorized request")
    }
    const decoded = jwt.verify(accessToken, process.env.ACCESS_TOKEN_SECRET)
    const user = await User.findById(decoded?.id).select("-password -hashedRefreshToken")

    if (!user) {
        throw new ApiError(401, "Invalid access token")
    }

    req.user = user;
    next()

}

export default verifyJWT