const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const productShcema = new Schema({
  name: { type: String, required: true },
  description: { type: String },
  price: { type: Number, required: true },
  category: { type: String },
  inStock: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Crud-Product", productShcema);
