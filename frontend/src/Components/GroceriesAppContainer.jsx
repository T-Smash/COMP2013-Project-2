import { useState, useEffect } from "react";
import CartContainer from "./CartContainer";
import ProductsContainer from "./ProductsContainer";
import NavBar from "./NavBar";
import axios from "axios";
import ProductForm from "./ProductForm";

//GroceriesAppContainer which is the main component that manages all logic
export default function GroceriesAppContainer() {
    const [productsData, setProductsData] = useState([]); //Products data from mongo
    const [productQuantity, setProductQuantity] = useState([]); //Quantity of each product

    const [cartList, setCartList] = useState([]); //List of products in cart
    const [formData, setFormData] = useState({
        //Form field for name, brand, price, image
        productName: "",
        brand: "",
        price: "",
        image: "",
    });
    const [postResponse, setPostResponse] = useState({ message: "", date: "" }); //Response for POST requests
    const [isEditing, setIsEditing] = useState(false); //Boolean to check if form is editing

    //useEffect to handle product data
    useEffect(() => {
        handleProductsDB(); //Fetch products from mongo after posting
    }, [postResponse]);

    //Handlers
    //GET Data from DB handler
    const handleProductsDB = async () => {
        try {
            const response = await axios.get("http://localhost:3000/products");
            console.log(response);
            setProductsData(response.data); //Set fetched products data to state
            setProductQuantity(
                response.data.map((product) => ({
                    _id: product._id, //Assign products id
                    quantity: 0, //Initialize product quantity to 0
                }))
            );
        } catch (error) {
            console.log(error.message);
        }
    };

    //Handle to reset the form
    const handleResetForm = () => {
        setFormData({
            //Reset all form data - name, brand, price, image
            productName: "",
            brand: "",
            price: "",
            image: "",
        });
    };

    //Handle the submission of data
    const handleOnSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isEditing) {
                //If editing product, update it
                handleOnUpdate(formData._id); //Update function using products ID
                handleResetForm(); //Reset the form data
                setIsEditing(false); //Set editing to false if not editing
            } else {
                //else if adding a new product, send a POST request
                await axios
                    .post("http://localhost:3000/products", formData)
                    .then((response) => {
                        setPostResponse(response.data);
                        console.log(response);
                    })
                    .then(() => handleResetForm()); //Reset form after submission
            }
        } catch (error) {
            console.log(error.message);
        }
    };

    //Handle the onChange event for the form
    const handleOnChange = (e) => {
        setFormData((prevData) => {
            return { ...prevData, [e.target.name]: e.target.value }; //Update the form data with edited values
        });
    };

    //Handle to delete one product by id
    const handleOnDelete = async (_id) => {
        try {
            const response = await axios.delete(
                `http://localhost:3000/products/${_id}`
            );
            setPostResponse(response.data);
            handleRemoveFromCart(_id); //Remove the product from the cart if its in there when deleting
        } catch (error) {
            console.log(error.message);
        }
    };

    //Handle the edit of one product by its id
    const handleOnEdit = async (_id) => {
        try {
            const productToEdit = await axios.get(
                `http://localhost:3000/products/${_id}`
            );
            setFormData({
                //Set the form fields with the details of the selected product
                productName: productToEdit.data.productName,
                brand: productToEdit.data.brand,
                price: productToEdit.data.price,
                image: productToEdit.data.image,
                _id: productToEdit.data._id,
            });
            setIsEditing(true); //Set isEditing to true if the form is being edited
        } catch (error) {
            console.log(error);
        }
    };

    //Handle updating the API PATCH route
    //**When editing a product, product was not updating when it was in the cart
    //Went back through old lectures, found solution through lecture 8 handlers
    const handleOnUpdate = async (_id) => {
        try {
            const result = await axios.patch(
                `http://localhost:3000/products/${_id}`,
                formData
            );
            setPostResponse({
                message: result.data.message,
                date: result.data.date,
            });
            setCartList((prevCartList) => {
                //Update the cart based on the current items in it
                return prevCartList.map(
                    (
                        product //Map over each product in the previous cart list
                    ) =>
                        //Check if the current products ID matches the ID of the product being updated
                        product._id === _id //If true, create new product with updated data
                            ? { ...product, ...formData } //Spread the product data and overwrite it with the updated form data
                            : product //If the IDS dont match, just return the original product
                );
            });
        } catch (error) {
            console.log(error);
        }
    };

    //Increases to quantity of a product by 1 when clicking "+", either in product mode or cart mode
    const handleAddQuantity = (productId, mode) => {
        if (mode === "cart") {
            //If user is adding quantity inside the cart itself
            const newCartList = cartList.map((product) => {
                if (product._id === productId) {
                    return { ...product, quantity: product.quantity + 1 }; //Increase quantity for product in cart
                }
                return product; //If its a different product return it without adding anything
            });
            setCartList(newCartList); //Update cart list
            return;
        } else if (mode === "product") {
            const newProductQuantity = productQuantity.map((product) => {
                //Check which product is being updated
                if (product._id === productId) {
                    return { ...product, quantity: product.quantity + 1 }; //Increase quantity for product in product list
                }
                return product;
            });
            setProductQuantity(newProductQuantity); //Update product quantity
            return;
        }
    };

    //Decreases to quantity of a product when clicking "-", either in product mode or cart mode
    const handleRemoveQuantity = (productId, mode) => {
        if (mode === "cart") {
            //If user is decreasing quantity on product list in cart
            const newCartList = cartList.map((product) => {
                if (product._id === productId && product.quantity > 1) {
                    return { ...product, quantity: product.quantity - 1 }; //Decrease quantity if it's greater than 1
                }
                return product;
            });
            setCartList(newCartList); //Update cart list
            return;
        } else if (mode === "product") {
            const newProductQuantity = productQuantity.map((product) => {
                if (product._id === productId && product.quantity > 0) {
                    return { ...product, quantity: product.quantity - 1 }; //Decrease quantity if it's greater than 0
                }
                return product;
            });
            setProductQuantity(newProductQuantity); //Update product quantity
            return;
        }
    };

    //Handle adding a product to the cart
    const handleAddToCart = (productId) => {
        const product = productsData.find(
            (product) => product._id === productId //Find the product by its ID
        );
        const pQuantity = productQuantity.find(
            (product) => product._id === productId //Find the product quantity by its ID
        );
        const newCartList = [...cartList]; //Copy the current cart
        const productInCart = newCartList.find(
            (product) => product._id === productId //Check if the product is already in it
        );
        if (productInCart) {
            productInCart.quantity += pQuantity.quantity; //Increase the quantity if the product is in the cart
        } else if (pQuantity.quantity === 0) {
            alert(`Please select quantity for ${product.productName}`); //Alert message if trying to add to cart with 0 quantity
        } else {
            newCartList.push({ ...product, quantity: pQuantity.quantity }); //Add the products selected quantity to the cart
        }
        setCartList(newCartList); //Update the cart with new product list
    };

    //Handle removing product from the cart
    const handleRemoveFromCart = (productId) => {
        const newCartList = cartList.filter(
            (product) => product._id !== productId //Filter and remove product from cart by id
        );
        setCartList(newCartList); //Update cart with the remaining products
    };

    //Handle emptying the cart
    const handleClearCart = () => {
        setCartList([]);
    };

    //App layout, NavBar, ProductForm, ProductsContainer, CartContainer
    //did not realize you had to put ProductForm first to get it to appear on the left - easy fix
    return (
        <div>
            {/* Show NavBar*/}
            <NavBar quantity={cartList.length} />
            <div className="GroceriesApp-Container">
                {/* Product Form section */}
                <ProductForm
                    productName={formData.productName} //Passing form data for product name
                    brand={formData.brand} //Passing for data for brand name
                    price={formData.price} //Passing data for price
                    image={formData.image} //Passing data for image
                    handleOnSubmit={handleOnSubmit} //Function to handle form submission
                    handleOnChange={handleOnChange} //Function to handle input changes
                    isEditing={isEditing} //Boolean to show if input is being edited currently
                    postResponse={postResponse}
                />
                {/* Product list section */}
                <ProductsContainer
                    products={productsData} //List all grocery products available
                    handleAddQuantity={handleAddQuantity}
                    handleRemoveQuantity={handleRemoveQuantity}
                    handleAddToCart={handleAddToCart} //Add to cart function
                    handleOnDelete={handleOnDelete} //Delete product function
                    handleOnEdit={handleOnEdit} //Edit product function
                    productQuantity={productQuantity} //Tracks quantity selected for each product before adding to cart
                />
                {/* Cart section */}
                <CartContainer
                    cartList={cartList} //Contains all items currently added to the cart
                    handleRemoveFromCart={handleRemoveFromCart}
                    handleAddQuantity={handleAddQuantity}
                    handleRemoveQuantity={handleRemoveQuantity}
                    handleClearCart={handleClearCart} //Clear the cart
                />
            </div>
        </div>
    );
}
