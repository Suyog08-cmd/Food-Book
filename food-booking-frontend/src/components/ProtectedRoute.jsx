import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, role }) => {
  const user = JSON.parse(localStorage.getItem("user"));

  // NOT LOGGED IN
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // ROLE MISMATCH
  if (role && user.role !== role) {
    return <Navigate to="/login" replace />;
  }

  // ALLOWED
  return children;
};

export default ProtectedRoute;
