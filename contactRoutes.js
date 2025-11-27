import express from "express";
const router = express.Router();

// Simple contact route for testing
router.post("/", (req, res) => {
  const { name, email, message } = req.body;
  console.log("📩 Contact form submitted:", { name, email, message });
  res.json({ message: "Message received successfully!" });
});

export default router;
