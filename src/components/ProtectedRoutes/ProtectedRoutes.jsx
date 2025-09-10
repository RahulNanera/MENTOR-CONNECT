import React from "react";
import { useNavigate } from "react-router-dom";

const ProtectedRoutes = () => {
  const navigate = useNavigate();
  const isLogin = localStorage.getItem("mentor-token");
  if (!isLogin) {
    navigate("/*");
    return null;
  }
  return <div></div>;
};

export default ProtectedRoutes;
