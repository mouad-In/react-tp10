const initialState = {
    isAuthenticated: false,
    user: null,
    users: [],
    error: null
};
export const authReducer = (state = initialState, action) => {
    switch (action.type) {
        case 'REGISTER_USER':
            return {
                ...state, users: [...state.users, action.payload]
            }
        case 'LOGIN_USER':
            return {
                ...state, user: action.payload,
                isAuthenticated: true,
                error: null
            }
        case 'LOGIN_FAIL':
            return {
                ...state, error: action.payload
            }
        case 'LOGOUT_USER':
            return {
                ...state, user: null,
                isAuthenticated: false
            };
           default :
            return state;
    }
};
export default authReducer;