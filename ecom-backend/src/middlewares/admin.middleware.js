import ApiError from "../utils/ApiError.js"

export const verifyAdmin = (req,res,next) => {

    const user = req.user
    if (!user) {
        throw new ApiError(401,"Unauthorized!")
    }
    if (user.role !== "admin") {
        throw new ApiError(403,"request not allowed!")
    }
    req.user = user
    next()
}