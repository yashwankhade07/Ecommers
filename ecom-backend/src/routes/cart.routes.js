import express from "express"
import { addToCart, getCart, removeFromCart } from "../controllers/cart.controller.js";
import verifyJWT from "../middlewares/auth.middleware.js";

const cartRouter =express.Router()

cartRouter.get("/",verifyJWT,getCart)
cartRouter.post("/add-to-cart",verifyJWT,addToCart)
cartRouter.delete("/remove", verifyJWT, removeFromCart)

export default cartRouter