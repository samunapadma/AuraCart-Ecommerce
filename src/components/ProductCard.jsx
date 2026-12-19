
import { Link } from "react-router-dom";

function ProductCard({ product, addToCart }) {
  return (
    <div className="product-card">

      <Link to={`/product/${product.id}`}>
        <img
          src={product.image}
          alt={product.title}
          className="product-image"
        />
      </Link>

      <div className="product-info">
        <p className="category">{product.category}</p>

        <h3>{product.title}</h3>

        <p className="rating">
          ⭐ {product.rating?.rate || "New"}
        </p>

        <h2>${product.price}</h2>

        <button
          className="add-btn"
          onClick={() => addToCart(product)}
        >
          + Add to Cart
        </button>
      </div>

    </div>
  );
}

export default ProductCard;
