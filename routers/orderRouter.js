import express from 'express'
import protect from '../middleware/authMiddleware.js';
import adminOnly from '../middleware/adminMiddleware.js';
import Order from '../models/Order.js'

const router = express.Router();

/**
 * CREATE ORDER
 */
router.post("/create", protect, async (req, res) => {
  try {
    const order = new Order({
      userId: req.user.id,
      products: req.body.products,
      totalAmount: req.body.totalAmount,
      address: req.body.address
    });

    await order.save();
    res.json({ message: "Order placed successfully", order });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * USER ORDERS
 */
router.get("/my-orders", protect, async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user.id });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * CANCEL ORDER (DELETE)
 */
router.delete("/cancel/:orderId", protect, async (req, res) => {
  try {
    const order = await Order.findById(req.params.orderId);

    // Check if order exists
    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }

    // Check if the user owns this order
    if (order.userId.toString() !== req.user.id.toString()) {
      return res.status(403).json({ error: "Not authorized to cancel this order" });
    }

    // Check if order can be cancelled (only Processing orders)
    if (order.status !== "Processing") {
      return res.status(400).json({ 
        error: `Cannot cancel order with status: ${order.status}` 
      });
    }

    // Delete the order
    await Order.findByIdAndDelete(req.params.orderId);

    res.json({ message: "Order cancelled successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * ADMIN - GET ALL ORDERS
 */
router.get("/admin/all-orders", protect, adminOnly, async (req, res) => {
  try {
    const orders = await Order.find().populate("userId", "name email");
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * ADMIN - UPDATE ORDER STATUS
 */
router.put("/admin/update-status/:orderId", protect, adminOnly, async (req, res) => {
  try {
    const { status } = req.body;
    
    const validStatuses = ["Processing", "Shipped", "Delivered", "Cancelled"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: "Invalid status" });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.orderId,
      { status },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }

    res.json({ message: "Order status updated", order });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * ADMIN - DELETE ORDER
 */
router.delete("/admin/delete/:orderId", protect, adminOnly, async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.orderId);

    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }

    res.json({ message: "Order deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router