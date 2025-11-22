//Initializing the model schema
const mongoose = require("mongoose");
const Schema = mongoose.Schema;

//Create the contact model schema
const productSchema = new Schema({
    productName: {
        type: String,
        required: true,
    },
    brand: {
        type: String,
        required: true,
    },
    price: {
        type: String,
        required: true,
    },
    image: {
        type: String,
        required: false,
    },
});

//Package and export the model
const Product = mongoose.model("Product", productSchema);
module.exports = Product;
