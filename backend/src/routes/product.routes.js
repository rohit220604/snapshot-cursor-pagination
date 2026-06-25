const express = require("express");
const productController = require("../controllers/product.controller");

const router = express.Router();

router.get("/", productController.listProducts);
router.post("/", productController.createProduct);
router.patch("/:id", productController.updateProduct);

module.exports = router;
