//ProductForm component used to create or edit a product
export default function ProductForm({
    productName, //Product Name
    brand, //Product Brand
    price, //Product Price
    image, //Product Image
    handleOnSubmit, //Function to handle submit edits
    handleOnChange, //Function to handle change of input values
    isEditing, //Boolean to show "editing" when inputing values
    postResponse,
}) {
    return (
        <div>
            <form onSubmit={handleOnSubmit}>
                <h2>Product Form</h2>
                {/* Input for Product Name */}
                <label htmlFor="productName"></label>
                <input
                    type="text"
                    name="productName" //Product Name used by handleOnChange to get correct field
                    id="productName" //ID that connects this input to label
                    value={productName} //Value coming from props
                    onChange={handleOnChange} //Being called whenever user is typing
                    placeholder="Product Name" //Placeholder text inside the input
                    required //Ensures form cant be submitted if its empty
                />
                <br />
                {/* Input for Brand */}
                <label htmlFor="brand"></label>
                <input
                    type="text"
                    name="brand" //Brand used by handleOnChange to get correct field
                    id="brand" //ID that connects this input to label
                    value={brand} //Value coming from props
                    onChange={handleOnChange} //Being called whenever user is typing
                    placeholder="Brand" //Placeholder text inside the input
                    required //Ensures form cant be submitted if its empty
                />
                <br />
                {/* Input for Price */}
                <label htmlFor="price"></label>
                <input
                    type="text"
                    name="price" //Price used by handleOnChange to get correct field
                    id="price" //ID that connects this input to label
                    value={price} //Value coming from props
                    onChange={handleOnChange} //Being called whenever user is typing
                    placeholder="Price" //Placeholder text inside the input
                    required //Ensures form cant be submitted if its empty
                />
                <br />
                {/* Input for Image */}
                <label htmlFor="image"></label>
                <input
                    type="text"
                    name="image" //Image used by handleOnChange to get correct field
                    id="image" //ID that connects this input to label
                    value={image} //Value coming from props
                    onChange={handleOnChange} //Being called whenever user is typing
                    placeholder="Image Link" //Placeholder text inside the input
                />
                <br />
                {/* If values are being edited - button changes to "editing" if not then "submit" */}
                <button>{isEditing ? "Editing" : "Submit"}</button>
            </form>
            <h5>{postResponse.message}</h5>
        </div>
    );
}
