const express = require("express");
const Cart = require("../models/Cart");

const router = express.Router();

// Add to cart
router.post("/add", async (req, res) => {
  try {
    const cart = await Cart.create(req.body);

    res.status(201).json(cart);
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});

// Get cart
router.get("/", async (req, res) => {
  try {
    const cartItems = await Cart.find()
      .populate("product")
      .populate("user");

    res.json(cartItems);
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});

// Remove item
router.delete("/:id", async (req, res) => {
  try {
    await Cart.findByIdAndDelete(req.params.id);

    res.json({
      message: "Item removed",
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});

module.exports = router;

// Clear Cart
router.delete("/clear/:userId", async (req, res) => {
  try {

    await Cart.deleteMany({
      user: req.params.userId,
    });

    res.json({
      message: "Cart Cleared",
    });

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }
});