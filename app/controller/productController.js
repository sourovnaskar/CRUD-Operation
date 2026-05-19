const Product = require("../model/productModel");
const statusCode = require("../helper/statusCode");
const { productSchema } = require("../utils/schemaValidation");

class ProductCrud {
  async createproduct(req, res) {
    try {
      const { error, value } = productSchema.validate(req.body);
      if (error) {
        return res.status(400).json({
          success: false,
          message: error.message,
        });
      } else {
        const product = new Product(value);
        await product.save();
        res.status(statusCode.CREATED).json({
          success: true,
          data: product,
          message: "Product Created Successfully",
        });
      }
    } catch (error) {
      res.status(statusCode.SERVER_ERROR).json({
        success: false,
        message: "Couldn't Successfully",
      });
    }
  }

  async getProduct(req, res) {
    try {
      const readProduct = await Product.find();
      res.status(statusCode.CREATED).json({
        success: true,
        data: readProduct,
        message: "Product Found Successfully",
      });
    } catch (error) {
      res.status(statusCode.SERVER_ERROR).json({
        success: true,
        data: readProduct,
        message: "Product Couldn't Found",
      });
    }
  }

  async getSingleProduct(req, res) {
    try {
      const id = req.params.id;
      const singleProduct = await Product.findById(id);
      res.status(statusCode.CREATED).json({
        success: true,
        data: singleProduct,
        message: "Product found by id Successfully",
      });
    } catch (error) {
      res.status(statusCode.SERVER_ERROR).json({
        success: false,
        message: "Product id not found",
      });
    }
  }

  async updateProduct(req, res) {
    try {
      const id = req.params.id;
      await Product.findByIdAndUpdate(id, req.body, { new: true });
      res.status(statusCode.CREATED).json({
        success: true,
        message: "Product Updated",
      });
    } catch (error) {
      res.status(statusCode.SERVER_ERROR).json({
        success: false,
        message: "Product didn't Update",
      });
    }
  }

  async deleteProduct(req, res) {
    try {
      const id = req.params.id;
      await Product.findByIdAndDelete(id);
      res.status(statusCode.CREATED).json({
        success: true,
        message: "Product Delete",
      });
    } catch (error) {
      res.status(statusCode.SERVER_ERROR).json({
        success: false,
        message: "Product Couldn't Delete",
      });
    }
  }
}

module.exports = new ProductCrud();
