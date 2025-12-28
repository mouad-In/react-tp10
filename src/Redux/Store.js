import { createStore, combineReducers, applyMiddleware } from "redux";
import { thunk } from "redux-thunk";

import productReducer from "./productsReducer";
import cartReducer from "./cartReducer";
import authReducer from "./authReducer";

const rootReducer = combineReducers({
  products: productReducer,
  cart: cartReducer,
  auth: authReducer
});

const store = createStore(
  rootReducer,
  applyMiddleware(thunk)
);

export default store;
