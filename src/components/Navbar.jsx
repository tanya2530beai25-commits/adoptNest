import { NavLink, Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useAuth } from "../context/AuthContext";

function Navbar() {

    const { user, logout } = useAuth();
    const navigate = useNavigate();

    // number of favorites from redux store
    const favorites = useSelector((state) => state.favorites);

    function handleLogout() {
        logout();
        navigate("/");
    }

    return (
        <header className="header">

            <Link to="/" className="logo">
                <span>🐾</span>
                <h1>adoptNest</h1>
            </Link>

            <nav>
                <NavLink to="/">Home</NavLink>
                <NavLink to="/adopt">Adopt</NavLink>
                <NavLink to="/rescue">Rescue</NavLink>
                <NavLink to="/favorites">Favorites ({favorites.length})</NavLink>
                <NavLink to="/my-requests">My Requests</NavLink>
                <NavLink to="/about">About Us</NavLink>

                {user ? (
                    <button onClick={handleLogout}>Logout ({user.username})</button>
                ) : (
                    <NavLink to="/login">Login</NavLink>
                )}
            </nav>

        </header>
    );
}

export default Navbar;
