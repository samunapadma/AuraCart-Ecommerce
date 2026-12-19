
import { Link } from "react-router-dom";

function Navbar({ cartCount = 0 }) {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        Aura<span>Cart</span>
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/">Products</Link>
        <Link to="/wishlist">♡ Wishlist</Link>
        <Link to="/cart">
          Cart 🛒 <span className="cart-count">{cartCount}</span>
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
