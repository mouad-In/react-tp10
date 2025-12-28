
import axios from "axios";

export const registeruser = (user) => ({
    type: "REGISTER_USER",
    payload: user
});
export const loginuser = (user, users) => {
    return (dispatch) => {
       
        const foundUser = users.find(
            u => u.username === user.username && u.password === user.password
        );

        if (foundUser) {
            
            dispatch({ type: "LOGIN_USER", payload: foundUser });
        } else {
            
            dispatch({ type: "LOGIN_FAIL", payload: "Invalid username or password" });
        }
    };
};

export const logoutUser = () => ({
    type: 'LOGOUT_USER'
});
export const fetchproduct = () => {
    return async (dispatch) => {
        dispatch({ type: 'FETCH_PRODUCTS_REQUEST' });
        try {
            const { data } = await axios.get('https://api.escuelajs.co/api/v1/products')
            dispatch({ type: 'FETCH_PRODUCTS_SUCCESS', payload: data });
        }
        catch (error) {
            dispatch({ type: 'FETCH_PRODUCTS_FAIL', payload: error.message });
        }
    }
}
export const setCategoryFilter = (category) => ({
    type: 'SET_CATEGORY_FILTER',
    payload: category
})
export const setMaxPriceFilter = (price) => ({
    type: 'SET_MAX_PRICE_FILTER',
    payload: price
})
export const addproduct = (product) => ({
    type: 'ADD_PRODUCT',
    payload: product
})
export const addToCart = product => ({
  type: "ADD_TO_CART",
  payload: product
});

export const removeFromCart = id => ({
  type: "REMOVE_FROM_CART",
  payload: id
});

export const increaseQty = id => ({
  type: "INCREASE_QTY",
  payload: id
});

export const decreaseQty = id => ({
  type: "DECREASE_QTY",
  payload: id
});
