import { Navigate } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";

function ProtectedRoute({ children }) {
  const { currentUser } = useAuthContext();

  return currentUser ? children : <Navigate to="/login" replace />;
}

export default ProtectedRoute;
