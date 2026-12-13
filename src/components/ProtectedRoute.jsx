import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// If user is not logged in, send them to the login page
function ProtectedRoute({ children }) {

    const { user } = useAuth();
    const location = useLocation();

    if (!user) {
        return <Navigate to="/login" state={{ from: location.pathname }} />;
    }

    return children;
}

export default ProtectedRoute;
