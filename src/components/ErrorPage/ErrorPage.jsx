import React from "react";
import { useNavigate } from "react-router-dom"; // React Router v6 hook
import "./ErrorPage.css"; // Make sure to create this CSS file for styling

const ErrorPage = () => {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate("/"); // Navigate to the home page
  };

  return (
    <div className="error-page">
      <div className="error-content">
        <h1 className="error-heading">Oops!</h1>
        <p className="error-message">
          Something went wrong. The page you're looking for doesn't exist.
        </p>
        <button className="go-home-button" onClick={handleGoHome}>
          Go to Home
        </button>
      </div>
    </div>
  );
};

export default ErrorPage;
