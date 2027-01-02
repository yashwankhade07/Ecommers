import express from "express";
import { registerUser,loginUser,logoutUser,getCurrentUser, addUserAddress } from "../controllers/auth.controller.js";
import verifyJWT from "../middlewares/auth.middleware.js";
import asyncHandler from "../utils/asyncHandler.js";
const authRouter = express.Router()


authRouter.post("/register",registerUser)
authRouter.post("/login",loginUser)
authRouter.post("/logout",asyncHandler(verifyJWT),logoutUser)
authRouter.get("/profile",verifyJWT,getCurrentUser)
authRouter.post("/add-address",verifyJWT,addUserAddress)


export default authRouter