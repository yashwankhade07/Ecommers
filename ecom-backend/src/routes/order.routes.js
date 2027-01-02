import express from "express"
import { verifyAdmin } from "../middlewares/admin.middleware.js"
import verifyJwt from "../middlewares/auth.middleware.js"
import { createOrder, getAllOrders,getMyOrders,getOrderById } from "../controllers/order.controller.js"
const orderRouter = express.Router()
orderRouter.post("/create-order",verifyJwt,createOrder);
orderRouter.get("/user-orders",verifyJwt,getMyOrders)
orderRouter.get("/:orderId",verifyJwt,getOrderById);
orderRouter.get("/all-orders",verifyJwt,verifyAdmin,getAllOrders)
export default orderRouter