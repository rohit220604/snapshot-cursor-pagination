const express = require("express");
const healthRoutes = require("./routes/health.routes");
const productRoutes = require("./routes/product.routes");

const app = express();

app.use(express.json());
app.use("/health", healthRoutes);
app.use("/products", productRoutes);

module.exports = app;
