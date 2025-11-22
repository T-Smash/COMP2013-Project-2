//QuantityCounter displays a counter to adjust product quantities
export default function QuantityCounter({
    productQuantity, //Current quantity of product
    handleAddQuantity,
    handleRemoveQuantity,
    _id, //Unique ID
    mode, //Shows what mode the counter is being used, product or cart
}) {
    return (
        <div className="ProductQuantityDiv">
            <div>
                {/* Button to decrease quantity being called with product ID and mode*/}
                <button onClick={() => handleRemoveQuantity(_id, mode)}>
                    -
                </button>
            </div>
            {/* Display current quantity value */}
            <p>{productQuantity}</p>
            <div>
                {/* Button to increase quantity also being called with product ID and mode */}
                <button onClick={() => handleAddQuantity(_id, mode)}>+</button>
            </div>
        </div>
    );
}
