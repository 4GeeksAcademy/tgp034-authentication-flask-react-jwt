import { Link, useNavigate } from "react-router-dom";

export const PrivateComponent = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("authToken");
        navigate("/login");
    };

    return (
        <div className="container-fluid flex-fill d-flex flex-column justify-content-center align-items-center">
            <h1>Private Page</h1>
            <p>This is a private page that requires authentication.</p>
            <p>Your token: {localStorage.getItem("authToken").slice(0, 50)}...</p>
            <Link to="/login">
                <button className="btn btn-link" onClick={handleLogout} type="button">
                    Logout
                </button>
            </Link>
        </div>
    );
};