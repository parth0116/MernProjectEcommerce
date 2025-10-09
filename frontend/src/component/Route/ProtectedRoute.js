import React from "react";
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

const ProtectedRoute = ({ element: Component, isAdmin }) => {
  const { loading, isAuthenticated, user } = useSelector((state) => state.user);

  if (loading) return null; // or loading spinner

  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (isAdmin && user.role !== "admin") return <Navigate to="/login" replace />;

  return <>{Component}</>; // render JSX properly
};

export default ProtectedRoute;
