import ProductCard from "./ProductCard";

//ProductsContainer displays a list of all available products
export default function ProductsContainer({
    products, //Array of products to display
    handleAddQuantity,
    handleRemoveQuantity,
    handleAddToCart,
    productQuantity, //Array tracking quantities selected for each product
    handleOnDelete, //Function to handle delete product
    handleOnEdit, //Function to handle edit product
}) {
    return (
        <div className="ProductsContainer">
            {/* Map through all products and show ProductCard for each */}
            {products.map((product) => (
                <ProductCard
                    key={product._id} //Unique key for each card
                    {...product} //Spread all product properties
                    //Find the corresponding quantity for this product
                    handleAddQuantity={handleAddQuantity}
                    handleRemoveQuantity={handleRemoveQuantity}
                    handleAddToCart={handleAddToCart} //Add product to cart
                    //Look for product in array and return quanitity
                    productQuantity={
                        productQuantity.find((p) => p._id === product._id)
                            ?.quantity
                    }
                    //Functions to delete and edit products
                    handleOnDelete={handleOnDelete}
                    handleOnEdit={handleOnEdit}
                />
            ))}
        </div>
    );
}
