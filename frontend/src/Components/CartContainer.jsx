import CartCard from "./CartCard";

//CartContainer which displays all items currently in the cart
export default function CartContainer({
    cartList, //Array of items in the cart
    handleRemoveFromCart, //Function to remove item from cart
    handleAddQuantity, //Function to add quantity
    handleRemoveQuantity, //Function to decrease quantity
    handleClearCart, //Function to clear the cart entirely
}) {
    return (
        <div className="CartContainer">
            {/* Display number of items inside the cart */}
            <h2>Cart items: {cartList.length}</h2>
            {/* If the cart has items, show cartList, otherwise show "No Items in cart" */}
            {cartList.length > 0 ? (
                <>
                    {console.log(cartList)}
                    {/* Mapping through each product to display a CartCard */}
                    {cartList.map((product) => (
                        <CartCard
                            key={product._id} //Unique key
                            {...product} // Spread operator to pass all item properties
                            handleRemoveFromCart={handleRemoveFromCart}
                            handleAddQuantity={handleAddQuantity}
                            handleRemoveQuantity={handleRemoveQuantity}
                        />
                    ))}
                    <div className="CartListBtns">
                        {/* Button to Clear Cart */}
                        <button
                            onClick={() => handleClearCart()}
                            className="RemoveButton"
                        >
                            Empty Cart
                        </button>
                        {/* Checkout button displaying total cost of all cart items */}
                        <button id="BuyButton">
                            Checkout:{" $"}
                            {cartList
                                .reduce(
                                    (total, item) =>
                                        total +
                                        parseFloat(
                                            item.price.replace("$", "")
                                        ) *
                                            item.quantity,
                                    0
                                )
                                .toFixed(2)}
                        </button>
                    </div>
                </>
            ) : (
                <h3>No items in cart</h3>
            )}
        </div>
    );
}
