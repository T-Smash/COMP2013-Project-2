//NavBar displays the app title, user greeting, and cart icon
export default function NavBar({ quantity }) {
    return (
        <nav className="NavBar">
            <div className="NavDiv NavUser">
                {/* User greeting */}
                <h3>Hello, username</h3>
            </div>
            <div className="NavDiv NavTitle">
                {/* App title */}
                <h2>Groceries App 🍎</h2>
            </div>
            <div className="NavDiv NavCart">
                {/* Shopping cart icon changes depending on cart contents */}
                <img
                    src={
                        quantity > 0
                            ? "src/assets/cart-full.png" //If cart has items, use cart-full.png
                            : "src/assets/cart-empty.png" // If cart is empty, use cart-empty.png
                    }
                />
            </div>
        </nav>
    );
}
