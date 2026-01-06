import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

export const ProtectedRoute = ({ element }) => {
  const { user, token } = useSelector((state) => state.auth);

  if (user != null && token != null) {
    return element;
  }
  return <Navigate to={"login"} replace />;
};
