import { createContext, useContext, useState, useEffect } from "react";

// Context to share the logged in user with all components
const AuthContext = createContext();

export function AuthProvider({ children }) {

    // get saved user from localStorage (if any)
    const [user, setUser] = useState(() => {
        const saved = localStorage.getItem("user");
        return saved ? JSON.parse(saved) : null;
    });

    // save user in localStorage whenever it changes
    useEffect(() => {
        localStorage.setItem("user", JSON.stringify(user));
    }, [user]);

    // Simple demo login (replace with real login later)
    function login(username, password) {
        if (username === "admin" && password === "1234") {
            setUser({ username: username });
            return true;
        }
        return false;
    }

    function logout() {
        setUser(null);
    }

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

// custom function to use the context easily
export function useAuth() {
    return useContext(AuthContext);
}
