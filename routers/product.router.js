import express from 'express'
import { allproduct, addproduct, singleproduct, updateproduct, deleteproduct } from '../controllers/product.controller.js'
import protect from '../middleware/authMiddleware.js'
import adminOnly from '../middleware/adminMiddleware.js'

const productRouter = express.Router()

// Public routes
productRouter.get('/', allproduct)
productRouter.get('/:id', singleproduct)

// Admin only routes
productRouter.post("/add", protect, adminOnly, addproduct)
productRouter.put("/:id", protect, adminOnly, updateproduct)
productRouter.delete("/:id", protect, adminOnly, deleteproduct)

export default productRouter;