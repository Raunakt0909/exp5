
const mongoose = require("mongoose");

const variant = new mongoose.Schema({
 sku:String, color:String, price:Number, stock:Number
});

const review = new mongoose.Schema({
 userId:String, rating:Number, comment:String
});

module.exports = mongoose.model("Catalog", new mongoose.Schema({
 name:String,
 category:String,
 variants:[variant],
 reviews:[review]
}));
