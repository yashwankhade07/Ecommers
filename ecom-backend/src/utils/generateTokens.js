import jwt from "jsonwebtoken";
import crypto from "node:crypto";

function generateAccessToken(user_id, role) {

    const access = jwt.sign({
        id: user_id,
        role: role
        },
        process.env.ACCESS_TOKEN_SECRET,
        {
            expiresIn: process.env.ACCESS_TOKEN_EXPIRY,
            algorithm: "HS256"
        }
    )
    return access
}
function generateRefreshToken(user_id, role) {

    const refresh = jwt.sign({
        id: user_id,
        role: role
    },
        process.env.REFRESH_TOKEN_SECRET,
        {
            expiresIn: process.env.REFRESH_TOKEN_EXPIRY,
            algorithm: "HS256"
        }
    )
    return refresh
}

function hashToken(token) {
    
    const hash = crypto.createHash("sha256")
    const hashedToken = hash.update(token)
    return hashedToken.digest("hex")
}
export {
    generateAccessToken,
    generateRefreshToken,
    hashToken
}