const express = require("express");

const routes = express.Router();

const productController = require("../controller/productController");
routes.post("/create", productController.createproduct);
routes.get("/get", productController.getProduct);
routes.get("/singleproduct/:id", productController.getSingleProduct);
routes.put("/update/:id", productController.updateProduct);
routes.delete("/delete/:id", productController.deleteProduct);


module.exports = routes;
