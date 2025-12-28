import { useSelector, useDispatch } from "react-redux";
import {
  removeFromCart,
  increaseQty,
  decreaseQty
} from "../Redux/Action";
import "./Cart.css";

const Cart = () => {
  const { items } = useSelector(state => state.cart);
  const dispatch = useDispatch();

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-container">
      <h1>Shopping Cart</h1>

      {items.length === 0 && <p>Your cart is empty</p>}

      {items.map(item => (
        <div className="cart-item" key={item.id}>
          <img src={item.images[0]} alt={item.title} />

          <div className="cart-info">
            <h3>{item.title}</h3>
            <p>${item.price}</p>

            <div className="qty-control">
              <button onClick={() => dispatch(decreaseQty(item.id))}>-</button>
              <span>{item.quantity}</span>
              <button onClick={() => dispatch(increaseQty(item.id))}>+</button>
            </div>
          </div>

          <button
            className="remove-btn"
            onClick={() => dispatch(removeFromCart(item.id))}
          >
            ✕
          </button>
        </div>
      ))}

      {items.length > 0 && (
        <h2 className="total">Total: ${total.toFixed(2)}</h2>
      )}
    </div>
  );
};

export default Cart;
