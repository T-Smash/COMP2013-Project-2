//Initializing Server
const express = require("express");
const server = express(); //Create the Server
const port = 3000; //Assign it to port 3000
const mongoose = require("mongoose"); //Import mongoose
require("dotenv").config(); //Import dotenv
const { DB_URI } = process.env; //To grab the same variable from the dotenv file
const cors = require("cors"); //For disabling default browser security
const Product = require("./models/product"); //Importing the model schema

//Middleware
server.use(express.json()); //To ensure data is transmitted as json
server.use(express.urlencoded({ extended: true })); //To ensure data is encoded and decoded while transmission
server.use(cors()); //Connects the front end and back end

//Database connection and server listening
mongoose
    .connect(DB_URI)
    .then(() => {
        server.listen(port, () => {
            console.log(
                `Database is connected\nServer is listening on ${port}`,
                console.log(new Date(Date.now()))
            );
        });
    })
    .catch((error) => console.log(error.message));

//Routes
//Root Route
server.get("/", (request, response) => {
    response.send("Server Is Live!");
});

//To GET all the data from contacts collection
server.get("/products", async (request, response) => {
    try {
        const products = await Product.find();
        response.send(products);
    } catch (error) {
        response.status(500).send({ message: error.message });
    }
});

//To POST new contact to DB
server.post("/products", async (request, response) => {
    const { productName, brand, price, image } = request.body;
    const newProduct = new Product({
        productName,
        brand,
        price,
        image,
    });
    try {
        await newProduct.save();
        response.status(200).send({
            message: `${productName} is added successfully!`,
            date: new Date(Date.now()),
        });
    } catch (error) {
        response.status(400).send({ message: error.message });
    }
});

//To DELETE a contact from DB by its id
server.delete("/products/:id", async (request, response) => {
    const { id } = request.params;
    try {
        await Product.findByIdAndDelete(id);
        response.send({
            message: `Product is deleted`,
            date: new Date(Date.now()),
        });
    } catch (error) {
        response.status(400).send({ message: error.message });
    }
});

//To GET one contact by id
server.get("/products/:id", async (request, response) => {
    const { id } = request.params;
    try {
        const productToEdit = await Product.findById(id);
        response.send(productToEdit);
    } catch (error) {
        response.status(500).send({ message: error.message });
    }
});

//To PATCH a contact by id
server.patch("/products/:id", async (request, response) => {
    const { id } = request.params;
    const { productName, brand, price, image } = request.body;
    try {
        await Product.findByIdAndUpdate(id, {
            productName,
            brand,
            price,
            image,
        });
        response.send({
            message: `${productName} edited with id: ${id}`,
            date: new Date(Date.now()),
        });
    } catch (error) {
        response.status(500).send({ message: error.message });
    }
});
