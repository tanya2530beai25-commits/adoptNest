import { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {

    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    // cursor goes to the username box when the page opens
    const usernameRef = useRef(null);

    useEffect(() => {
        usernameRef.current.focus();
    }, []);

    function handleSubmit(e) {
        e.preventDefault();

        if (username === "" || password === "") {
            setError("Please fill in both fields.");
            return;
        }

        const success = login(username, password);

        if (success) {
            // go back to the page user wanted, or home
            const goTo = location.state ? location.state.from : "/";
            navigate(goTo);
        } else {
            setError("Invalid username or password.");
        }
    }

    return (
        <main className="form-page">

            <section className="form-box small">

                <h2>Login to adoptNest 🐾</h2>

                <form onSubmit={handleSubmit}>

                    <label>Username</label>
                    <input
                        ref={usernameRef}
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="Enter your username"
                    />

                    <label>Password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                    />

                    {error && <p className="error">{error}</p>}

                    <button type="submit" className="btn submit-btn">
                        Login
                    </button>

                    <p className="login-hint">
                        Demo login — username: <strong>admin</strong>, password: <strong>1234</strong>
                    </p>

                </form>

            </section>

        </main>
    );
}

export default Login;
