import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { UserContext } from "../context/UserContext";

export default function ProtectedRoute({ children }) {
  const { user } = useContext(UserContext);

  // If user is not logged in, redirect to login page
  if (!user) {
    return <Navigate to="/" />;
  }

  // Otherwise, render the children (protected page)
  return children;
}
