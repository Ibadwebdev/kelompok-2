import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const token = false;

  if (!token) {
    return <Navigate to={"/login"} />;
  }
  return children;
}
