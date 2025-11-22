//Importing QuauantityCounter for controlling product quantities in cart
import QuantityCounter from "./QuantityCounter";

//CartCard component to display a single item inside the shopping cart
export default function CartCard({
    _id, //Product ID
    image, //Product image
    productName, //Product name
    price, //Product price
    quantity, //Quantity of items in the cart
    handleRemoveFromCart, //Function to remove item from cart
    handleAddQuantity, //Function to add quantity
    handleRemoveQuantity, //Function to decrease quantity
}) {
    return (
        <div className="CartCard">
            {/* Div containing the product info */}
            <div className="CartCardInfo">
                {/* Product image */}
                <img src={image} alt="" />
                {/* Product name */}
                <p>{productName}</p>
                {/* Product price */}
                <p>{price}</p>

                {/* Quantity counter which allows increasing and decreasing */}
                <QuantityCounter
                    _id={_id}
                    productQuantity={quantity}
                    handleAddQuantity={handleAddQuantity}
                    handleRemoveQuantity={handleRemoveQuantity}
                    mode="cart" //Indicating its used inside the cart mode
                />
                {/* <h3>x {quantity}</h3> */}
            </div>

            <div>
                <h3>
                    {/* Total price for this product (price * quantity) */}
                    Total: $
                    {(parseFloat(price.replace("$", "")) * quantity).toFixed(2)}
                </h3>
                <button
                    onClick={() => handleRemoveFromCart(_id)} // Calls the remove function with the product ID
                    className="RemoveButton"
                >
                    Remove
                </button>
            </div>
        </div>
    );
}
