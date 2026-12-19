
import { Link } from "react-router-dom";

function Wishlist({ wishlist, addToCart, removeWishlist }) {

  return (
    <div className="wishlist-page">

      <h1>My Wishlist 💜</h1>

      {wishlist.length === 0 ? (
        <div className="empty-cart">
          <h2>No Wishlist Products Yet!</h2>
          <Link to="/" className="shop-btn">
            Explore Products
          </Link>
        </div>
      ) : (

        <div className="product-grid">

          {wishlist.map((product) => (
            <div className="product-card" key={product.id}>

              <Link to={`/product/${product.id}`}>
                <img
                  src={product.image}
                  alt={product.title}
                  className="product-image"
                />
              </Link>

              <h3>{product.title}</h3>
              <h2>${product.price}</h2>

              <button
                className="add-btn"
                onClick={() => addToCart(product)}
              >
                Add to Cart
              </button>

              <button
                className="remove-btn"
                onClick={() => removeWishlist(product.id)}
              >
                Remove ♡
              </button>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default Wishlist;
