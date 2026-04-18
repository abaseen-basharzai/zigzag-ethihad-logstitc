import { Navigate, useLocation } from "react-router-dom";

const PrivateRoute = ({ children }) => {
  const location = useLocation();

  // Safe token retrieval with error handling
  const getToken = () => {
    try {
      // First try localStorage
      if (typeof window !== "undefined" && window.localStorage) {
        return localStorage?.getItem("token");
      }
      return null;
    } catch (error) {
      console.error("Failed to access localStorage:", error);
      return null;
    }
  };

  const token = getToken();

  if (!token) {
    // Redirect to login with current location to return after auth
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

export default PrivateRoute;
