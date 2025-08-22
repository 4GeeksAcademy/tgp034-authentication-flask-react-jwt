import { Link, useNavigate } from "react-router-dom";
import { LoginUser } from "../apiCalls/apiCalls";
import { useState } from "react";

export const LoginForm = () => {
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const handleLogin = async (event) => {
        event.preventDefault();
        setError(null);
        const email = event.target.email.value;
        const password = event.target.password.value;

        try {
            const token = await LoginUser(email, password);
            if (!token) {
                setError("Login failed: No data returned");
            } else {
                console.log("Login successful");
                localStorage.setItem("authToken", token);
                navigate('/private');
            }
        } catch (error) {
            setError("Login failed: " + error.message);
        }
    };

    return (
        <form onSubmit={handleLogin}>
            {error &&
                <div className="alert alert-danger" role="alert">
                    {error}
                </div>
            }
            <div className="form-group">
                <label htmlFor="email">Email address</label>
                <input type="email" className="form-control" id="email" placeholder="Enter email" />
            </div>
            <div className="form-group mb-2">
                <label htmlFor="password">Password</label>
                <input type="password" className="form-control" id="password" placeholder="Password" />
            </div>
            <button type="submit" className="btn btn-primary">Submit</button>
            <Link to="/signup">
                <button className="btn btn-link" type="button">
                    Don't have an account? Sign Up
                </button>
            </Link>
        </form>
    );
};