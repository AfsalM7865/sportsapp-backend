// const express = require("express");
// const Product = require("../models/Product");

// const protect = require("../middleware/authMiddleware");
// const admin = require("../middleware/adminMiddleware");

// const router = express.Router();



// router.post("/", protect, admin, async (req, res) => {
//   try {
//     const product = await Product.create(req.body);

//     res.status(201).json(product);
//   } catch (error) {
//     res.status(500).json({
//       error: error.message,
//     });
//   }
// });

// router.get("/", async (req, res) => {
//   try {
//     const products = await Product.find();

//     res.json(products);
//   } catch (error) {
//     res.status(500).json({
//       error: error.message,
//     });
//   }
// });


// router.get("/:id", async (req, res) => {
//   try {
//     const product = await Product.findById(req.params.id);

//     if (!product) {
//       return res.status(404).json({
//         message: "Product not found",
//       });
//     }

//     res.json(product);
//   } catch (error) {
//     res.status(500).json({
//       error: error.message,
//     });
//   }
// });


// router.put("/:id", protect, admin, async (req, res) => {
//   try {
//     const product = await Product.findByIdAndUpdate(
//       req.params.id,
//       req.body,
//       {
//         new: true,
//       }
//     );

//     if (!product) {
//       return res.status(404).json({
//         message: "Product not found",
//       });
//     }

//     res.json(product);
//   } catch (error) {
//     res.status(500).json({
//       error: error.message,
//     });
//   }
// });


// router.delete("/:id", protect, admin, async (req, res) => {
//   try {
//     const product = await Product.findByIdAndDelete(
//       req.params.id
//     );

//     if (!product) {
//       return res.status(404).json({
//         message: "Product not found",
//       });
//     }

//     res.json({
//       message: "Product deleted successfully",
//     });
//   } catch (error) {
//     res.status(500).json({
//       error: error.message,
//     });
//   }
// });

// module.exports = router;

const express = require("express");
const Product = require("../models/Product");

const protect = require(
  "../middleware/authMiddleware"
);

const admin = require(
  "../middleware/adminMiddleware"
);

const router = express.Router();


// Add Product (Admin Only)
router.post(
  "/",
  protect,
  admin,
  async (req, res) => {
    try {
      const product =
        await Product.create(req.body);

      res.status(201).json(product);
    } catch (error) {
      res.status(500).json({
        error: error.message,
      });
    }
  }
);


// Get All Products
router.get("/", async (req, res) => {
  try {
    const products =
      await Product.find();

    res.json(products);
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});


// Get Single Product
router.get("/:id", async (req, res) => {
  try {
    const product =
      await Product.findById(
        req.params.id
      );

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});


// Update Product (Admin Only)
router.put(
  "/:id",
  protect,
  admin,
  async (req, res) => {
    try {
      const product =
        await Product.findByIdAndUpdate(
          req.params.id,
          req.body,
          {
            new: true,
          }
        );

      if (!product) {
        return res.status(404).json({
          message: "Product not found",
        });
      }

      res.json(product);
    } catch (error) {
      res.status(500).json({
        error: error.message,
      });
    }
  }
);


// Delete Product (Admin Only)
router.delete(
  "/:id",
  protect,
  admin,
  async (req, res) => {
    try {
      const product =
        await Product.findByIdAndDelete(
          req.params.id
        );

      if (!product) {
        return res.status(404).json({
          message: "Product not found",
        });
      }

      res.json({
        message:
          "Product deleted successfully",
      });
    } catch (error) {
      res.status(500).json({
        error: error.message,
      });
    }
  }
);

module.exports = router;