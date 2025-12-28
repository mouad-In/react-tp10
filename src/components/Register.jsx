import { useState } from "react";
import { useDispatch } from "react-redux";
import { registeruser } from "../Redux/Action";
import { useNavigate, Link } from "react-router-dom";
import "./Auth.css";
const Register = () => {
    const [form, setForm] = useState({
        name: "",
        username: "",
        email: "",
        password: "",
        confirmPassword: ""
    })
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();

        if (form.password !== form.confirmPassword) {
            alert("Passwords do not match");
            return;
        }

        dispatch(registeruser(form));
        navigate("/login");
    };
    return (
        <div className="auth-container">
            <form className="auth-box" onSubmit={handleSubmit}>
                <h2>Register</h2>

                <input
                    type="text"
                    placeholder="Name"
                    required
                    onChange={e => setForm({ ...form, name: e.target.value })}
                />

                <input
                    type="text"
                    placeholder="Username"
                    required
                    onChange={e => setForm({ ...form, username: e.target.value })}
                />

                <input
                    type="email"
                    placeholder="Email"
                    required
                    onChange={e => setForm({ ...form, email: e.target.value })}
                />

                <input
                    type="password"
                    placeholder="Password"
                    required
                    onChange={e => setForm({ ...form, password: e.target.value })}
                />

                <input
                    type="password"
                    placeholder="Confirm Password"
                    required
                    onChange={e => setForm({ ...form, confirmPassword: e.target.value })}
                />

                <button type="submit">Register</button>

                <p>
                    Already have an account? <Link to="/login">Login</Link>
                </p>
            </form>
        </div>
    )
}
export default Register;