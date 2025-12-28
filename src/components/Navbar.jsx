import { Link, useLocation } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logoutUser } from "../Redux/Action";
import { FaShoppingCart, FaUser } from "react-icons/fa";
import "./navbar.css";

const Navbar = () => {
    const location = useLocation();
    const dispatch = useDispatch();
    const { isAuthenticated } = useSelector(state => state.auth);
    const cartItems = useSelector(state => state.cart?.items || []); 

    if (location.pathname === "/login" || location.pathname === "/register") {
        return null;
    }

    return (
        <nav className="navbar">
            <Link to="/" className="logo">jinniStore</Link>
            <ul className="nav-links"> 
                {isAuthenticated && (
                    <>
                        <li><Link to="/about">About</Link></li>
                        <li><Link to="/products">Products</Link></li>
                    </>
                )}
                {isAuthenticated && (
                    <li>
                        <Link to="/cart">
                            <FaShoppingCart /> ({cartItems.length})
                        </Link>
                    </li>
                )}
                {isAuthenticated ? (
                    <li onClick={() => dispatch(logoutUser())} className="logout">
                        Logout
                    </li>
                ) : (
                    <li>
                        <Link to="/login">
                            <FaUser /> Login
                        </Link>
                    </li>
                )}
            </ul>
        </nav>
    );
};

export default Navbar;
