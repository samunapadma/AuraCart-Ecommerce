
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function ProductDetails({ addToCart }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Product not found");
        return res.json();
      })
      .then((data) => setProduct(data))
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <h2>Loading...</h2>;

  if (!product) return <h2>Product not found!</h2>;

  return (
    <div className="details-page">

      <img src={product.image} alt={product.title} />

      <div className="details-info">
        <p className="category">{product.category}</p>

        <h1>{product.title}</h1>

        <h2>${product.price}</h2>

        <p>⭐ {product.rating?.rate} / 5</p>

        <p>{product.description}</p>

        <button
          className="add-btn"
          onClick={() => addToCart(product)}
        >
          Add to Cart 🛒
        </button>

        <br /><br />

        <Link to="/">← Continue Shopping</Link>
      </div>

    </div>
  );
}

export default ProductDetails;
