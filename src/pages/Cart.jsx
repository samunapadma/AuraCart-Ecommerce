
import { Link } from "react-router-dom";

function Cart({ cart, increase, decrease, remove }) {

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cart.length === 0) {
    return (
      <div className="empty-cart">
        <h1>Your Cart is Empty 🛒</h1>
        <p>Looks like you haven't added anything yet!</p>
        <Link to="/" className="shop-btn">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-page">

      <h1>My Shopping Cart 💜</h1>

      {cart.map((item) => (
        <div className="cart-item" key={item.id}>

          <img src={item.image} alt={item.title} />

          <div className="cart-info">
            <h3>{item.title}</h3>
            <p>${item.price}</p>

            <button onClick={() => decrease(item.id)}>-</button>
            <span> {item.quantity} </span>
            <button onClick={() => increase(item.id)}>+</button>

            <button
              className="remove-btn"
              onClick={() => remove(item.id)}
            >
              Remove
            </button>
          </div>

        </div>
      ))}

      <div className="cart-total">
        <h2>Grand Total: ${total.toFixed(2)}</h2>
        <Link to="/" className="shop-btn">
          Continue Shopping
        </Link>
      </div>

    </div>
  );
}

export default Cart;
