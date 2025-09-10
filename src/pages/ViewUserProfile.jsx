import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./CSS/ViewUserProfile.css";
import { toast } from "react-toastify";
import D_Photo from "../assets/d_photo.png";

function ViewUserProfile() {
  const [userData, setUserData] = useState({
    name: "",
    username: "",
    email: "",
    languages: [],
    image: null,
  });
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const response = await fetch("http://localhost:3000/userProfile", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("user-token")}`,
          },
        });

        const data = await response.json();
        setUserData({
          ...data,
          languages: data.languages.join(", "),
        });
      } catch (error) {
        console.log(error);
        toast.error("Failed to fetch user profile");
      }
    };

    fetchUserProfile();
  }, []);

  return (
    <div className="user-profile-container">
      <h1>User Profile</h1>
      <img src={D_Photo} alt="Profile" />
      <p>Name: {userData.name}</p>
      <p>Username: {userData.username}</p>
      <p>Email: {userData.email}</p>
      <p>Languages: {userData.languages}</p>
      <button className="btn1" onClick={() => navigate("/userhome")}>
        Back to Home
      </button>
    </div>
  );
}

export default ViewUserProfile;
