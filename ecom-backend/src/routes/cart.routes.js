import express from "express"
import { addToCart, removeFromCart } from "../controllers/cart.controller.js";
import verifyJWT from "../middlewares/auth.middleware.js";

const cartRouter =express.Router()

cartRouter.post("/add-to-cart",verifyJWT,addToCart)
cartRouter.delete("/remove", verifyJWT, removeFromCart)

export default cartRouter