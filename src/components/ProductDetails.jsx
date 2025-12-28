import { useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { addToCart } from "../Redux/Action";
import "./ProductDetails.css";

const ProductDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const product = useSelector(state =>
    state.products.products.find(p => p.id === Number(id))
  );

  if (!product) {
    return <p className="loading">Product not found</p>;
  }

  return (
    <div className="details-container">
      <div className="details-image">
        <img src={product.images[0]} alt={product.title} />
      </div>

      <div className="details-info">
        <h1>{product.title}</h1>
        <p className="category">{product.category.name}</p>
        <h2>${product.price}</h2>
        <p className="description">{product.description}</p>

        <button onClick={() => dispatch(addToCart(product))}>
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductDetails;
