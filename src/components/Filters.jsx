import { useDispatch, useSelector } from "react-redux";
import { setCategoryFilter, setMaxPriceFilter } from "../Redux/Action";
import "./Filters.css";

const Filters = () => {
  const dispatch = useDispatch();
  const { products } = useSelector(state => state.products);

  const categories = ["all", ...new Set(products.map(p => p.category.name))];

  return (
    <div className="filters">
      <select onChange={(e) => dispatch(setCategoryFilter(e.target.value))}>
        {categories.map((cat, index) => (
          <option key={index} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      <input
        type="number"
        placeholder="Max price"
        onChange={(e) => dispatch(setMaxPriceFilter(Number(e.target.value)))}
      />
    </div>
  );
};

export default Filters;
