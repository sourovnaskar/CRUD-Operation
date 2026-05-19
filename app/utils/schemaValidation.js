const joi = require("joi");
const productSchema = joi.object({
  name: joi.string().min(3).required(),
  description: joi.string().min(6).max(200).required(),
  price: joi.number().integer().min(2).max(3).required(),
  category: joi.string().min(2).max(100),
  inStock: joi.boolean().default(true),
});

module.exports = {productSchema};
