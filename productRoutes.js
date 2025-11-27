import express from "express";
import Product from "../models/Product.js";

const router = express.Router();

// Get all products
router.get("/", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

// Add demo products manually (optional route)
router.post("/seed", async (req, res) => {
  try {
    await Product.deleteMany();

    const demoProducts = [
      {
        name: "Red High Heels",
        price: 4500,
        image: "https://i.imgur.com/VyU6qB4.jpg",
      },
      {
        name: "Casual White Sneakers",
        price: 3200,
        image: "https://i.imgur.com/aG5UO4x.jpg",
      },
      {
        name: "Golden Sandals",
        price: 2700,
        image: "https://i.imgur.com/N8K7N6R.jpg",
      },
      {
        name: "Elegant Black Heels",
        price: 4900,
        image: "https://i.imgur.com/f1K98J1.jpg",
      },
    ];

    await Product.insertMany(demoProducts);
    res.json({ success: true, message: "Demo products added!" });
  } catch (err) {
    res.status(500).json({ error: "Failed to seed products" });
  }
});

export default router;
