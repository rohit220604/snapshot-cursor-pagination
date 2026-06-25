const express = require("express");
const cors = require("cors");

const healthRoutes = require("./routes/health.routes");
const productRoutes = require("./routes/product.routes");

const app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
  })
);

app.use(express.json());

app.use("/health", healthRoutes);
app.use("/products", productRoutes);

module.exports = app;