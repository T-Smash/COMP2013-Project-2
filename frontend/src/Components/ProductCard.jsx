import QuantityCounter from "./QuantityCounter";

//ProductCard displays individual product details and allows adding to the cart
export default function ProductCard({
    _id, //product ID
    productName, //Product Name
    brand, //Product Brand
    image, //Image
    price, //Product Price
    productQuantity, //Quantity of products in the cart
    handleAddQuantity, //Function to add quantity
    handleRemoveQuantity, //Function to decrease quantity
    handleAddToCart, //Function to add to cart
    handleOnDelete, //Function to delete product
    handleOnEdit, //Function to edit product
}) {
    return (
        <div className="ProductCard">
            {/* Display product name */}
            <h3>{productName}</h3>
            {/* Display product image */}
            <img src={image} alt="" />
            {/* Display brand */}
            <h4>{brand}</h4>
            {/* <div className="ProductQuantityDiv">
        <div onClick={() => handleRemoveQuantity(id)} className="QuantityBtn">
          <p>➖</p>
        </div>

        <p>{productQuantity}</p>
        <div onClick={() => handleAddQuantity(id)} className="QuantityBtn">
          <p>➕</p>
        </div>
      </div> */}

            {/* Quantity counter which allows increasing and decreasing */}
            <QuantityCounter
                handleAddQuantity={handleAddQuantity}
                productQuantity={productQuantity}
                handleRemoveQuantity={handleRemoveQuantity}
                _id={_id}
                mode="product"
            />
            {/* Product price */}
            <h3>{price}</h3>
            {/* Add to cart, delete, edit- function buttons */}
            <button onClick={() => handleAddToCart(_id)}>Add to Cart</button>
            <button
                onClick={() => handleOnEdit(_id)}
                style={{ backgroundColor: "blue" }}
            >
                Edit
            </button>
            <button
                onClick={() => handleOnDelete(_id)}
                style={{ backgroundColor: "red" }}
            >
                Delete
            </button>
        </div>
    );
}
