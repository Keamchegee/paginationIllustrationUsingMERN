// routes/products.js
import express from "express";
import Product from "../models/Product.js"; // Mongoose model

const router = express.Router();

// GET /api/products?page=1&limit=5
router.get("/", async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 5;
  const skip = (page - 1) * limit;

  try {
    const [products, total] = await Promise.all([
      Product.find().skip(skip).limit(limit), // get slice
      Product.countDocuments()                // count total
    ]);

    res.json({
      page,
      totalPages: Math.ceil(total / limit),
      totalItems: total,
      items: products
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
