import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchproduct } from "../Redux/Action";
import ProductCard from "./ProductCards";
import Filters from "./Filters";
import "./Products.css";

const Products = () => {
  const dispatch = useDispatch();
  const { filteredProducts, loading } = useSelector(state => state.products);

  useEffect(() => {
    dispatch(fetchproduct());
  }, [dispatch]);

  if (loading) return <p className="loading">Loading...</p>;

  return (
    <>
      <Filters />
      <div className="products-container">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </>
  );
};

export default Products;
