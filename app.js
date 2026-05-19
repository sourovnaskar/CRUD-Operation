const express = require("express");
require("dotenv").config();

const app = express();

const connectDB = require("./app/config/db");
connectDB();

app.use(express.json());

const productRoutes = require("./app/routes/productRoutes");
app.use("/product",productRoutes);

const port = 8000;
app.listen(port, () => {
  console.log("Server Running Successfully");
});
