const productService = require("../services/product.service");
const {
  validateCreateProduct,
  validateUpdateProduct,
  validateProductId,
  validateListProductsQuery,
} = require("../validators/product.validator");

async function createProduct(req, res) {
  const validation = validateCreateProduct(req.body);

  if (!validation.success) {
    return res.status(400).json({
      success: false,
      message: validation.message,
    });
  }

  try {
    const product = await productService.createProduct(validation.data);

    return res.status(201).json({
      success: true,
      message: "Product created successfully.",
      data: product,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to create product";

    return res.status(500).json({
      success: false,
      message,
    });
  }
}

async function updateProduct(req, res) {
  const idValidation = validateProductId(req.params.id);

  if (!idValidation.success) {
    return res.status(404).json({
      success: false,
      message: "Product not found.",
    });
  }

  const validation = validateUpdateProduct(req.body);

  if (!validation.success) {
    return res.status(400).json({
      success: false,
      message: validation.message,
    });
  }

  try {
    const product = await productService.updateProduct(
      idValidation.data,
      validation.data,
    );

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Product updated successfully.",
      data: product,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to update product";

    return res.status(500).json({
      success: false,
      message,
    });
  }
}

async function listProducts(req, res) {
  const validation = validateListProductsQuery(req.query);

  if (!validation.success) {
    return res.status(400).json({
      success: false,
      message: validation.message,
    });
  }

  try {
    const result = await productService.listProducts(validation.data);

    return res.status(200).json({
      success: true,
      data: result.data,
      pagination: result.pagination,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to fetch products";

    return res.status(500).json({
      success: false,
      message,
    });
  }
}

module.exports = {
  createProduct,
  updateProduct,
  listProducts,
};
