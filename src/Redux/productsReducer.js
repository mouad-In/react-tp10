const initialState = {
  products: [],
  filteredProducts: [],
  loading: false,
  error: null,
  selectedCategory: "all",
  maxPrice: 0
};

export const productsReducer = (state = initialState, action) => {
  switch(action.type){

    case 'FETCH_PRODUCTS_REQUEST':
      return { ...state, loading: true };

    case 'FETCH_PRODUCTS_SUCCESS':
      return {
        ...state,
        loading: false,
        products: action.payload,
        filteredProducts: action.payload
      };

    case 'SET_CATEGORY_FILTER': {
      const category = action.payload;
      const filtered = state.products.filter(p =>
        category === "all" ? true : p.category.name === category
      );
      return {
        ...state,
        selectedCategory: category,
        filteredProducts: filtered
      };
    }

    case 'SET_MAX_PRICE_FILTER': {
      const price = action.payload;
      const filtered = state.products.filter(p =>
        price === 0 ? true : p.price <= price
      );
      return {
        ...state,
        maxPrice: price,
        filteredProducts: filtered
      };
    }

    default:
      return state;
  }
};
export default productsReducer;