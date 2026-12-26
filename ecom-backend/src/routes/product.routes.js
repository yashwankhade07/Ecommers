import express from "express"
import { verifyAdmin } from "../middlewares/admin.middleware.js"
import { upload } from "../middlewares/multer.middleware.js"
import { 
    createProduct,
    createCategory, 
    getAllProducts, 
    getProductById,
    deleteProduct,
    softDeleteProduct,
    updateProduct
} from "../controllers/product.controller.js"
import verifyJwt from "../middlewares/auth.middleware.js"

const productRouter = express.Router()

productRouter.post("/create-product",verifyJwt,verifyAdmin,upload.single("image"),createProduct)
productRouter.post("/create-category",verifyJwt,verifyAdmin,createCategory)
productRouter.get("/all-products",verifyJwt,getAllProducts)
productRouter.get("/:id",verifyJwt,getProductById)
productRouter.delete("/:id",verifyJwt,verifyAdmin,deleteProduct)
productRouter.patch("/:id",verifyJwt,verifyAdmin,softDeleteProduct)
productRouter.patch("/update/:id",verifyJwt,verifyAdmin,updateProduct)

export default productRouter