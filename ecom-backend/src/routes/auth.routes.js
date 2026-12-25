import express from "express";
import { registerUser,loginUser,logoutUser } from "../controllers/auth.controller.js";
import verifyJWT from "../middlewares/auth.middleware.js";
import asyncHandler from "../utils/asyncHandler.js";
const authRouter = express.Router()


authRouter.post("/register",registerUser)
authRouter.post("/login",loginUser)
authRouter.post("/logout",asyncHandler(verifyJWT),logoutUser)


export default authRouter