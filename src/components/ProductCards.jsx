import { useDispatch } from "react-redux";
import { addToCart } from "../Redux/Action";
import { Link } from "react-router-dom";
import "./ProductCard.css";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  return (
    <div className="card">
      <img src={product.images[0]} alt={product.title} />

      <h3>{product.title}</h3>
      <p className="price">${product.price}</p>

      <div className="card-buttons">
        <button
          className="details-btn"
        >
          <Link to={`/products/${product.id}`}>
            Voir détail
          </Link>
        </button>

        <button
          className="cart-btn"
          onClick={() => dispatch(addToCart(product))}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
 