import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./CSS/ViewMentorProfile.css";
import { toast } from "react-toastify";
import M1Img from "../assets/Rahul.jpg";
import Rating from "../components/Rating/Rating";

function ViewMentorProfile() {
  const [mentorData, setMentorData] = useState({
    name: "",
    username: "",
    email: "",
    languages: "",
    expertise: "",
    image: null,
    mentorURL: "",
    category: "",
    state: "",
    city: "",
    gender: "",
    yearsOfExperience: 0,
    totalMentoredSessions: 0,
    rating: 0,
  });

  const navigate = useNavigate();

  useEffect(() => {
    const fetchMentorProfile = async () => {
      try {
        const response = await fetch("http://localhost:3000/mentorProfile", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("mentor-token")}`,
          },
        });

        if (!response.ok) {
          throw new Error("Network response was not ok");
        }

        const data = await response.json();
        setMentorData({
          ...data,
          languages: data.languages ? data.languages.join(", ") : "",
          expertise: data.expertise ? data.expertise.join(", ") : "",
          rating: data.rating || 0,
        });
      } catch (error) {
        console.error(error);
        toast.error("Failed to fetch mentor profile");
      }
    };

    fetchMentorProfile();
  }, []);

  return (
    <div className="Mentor-Profile-Container">
      <div className="ImgDiv">
        <img src={M1Img} alt="Profile" id="Men1" />
        <Rating className="Rating-container" />
      </div>
      <div id="DescDiv">
        <p className="DetailsNameP">{mentorData.name}</p>
        <p className="Detailp">{mentorData.username}</p>
        <p className="Detailp">{mentorData.email}</p>
        <p className="Detailsp">
          <b>Languages: - </b> {mentorData.languages}
        </p>
        <p className="Detailsp">
          <b>Expertise: - </b> {mentorData.expertise}
        </p>
        <p className="Detailsp">
          <b>Category: - </b> {mentorData.category}
        </p>
        <p className="Detailsp">
          <b>State: - </b> {mentorData.state}
        </p>
        <p className="Detailsp">
          <b>City : - </b> {mentorData.city}
        </p>
        <p className="Detailsgp">
          <b>Gender: - </b> {mentorData.gender}
        </p>
        <p className="Detailsyp">
          <b>Years of Experience: - </b> {mentorData.yearsOfExperience}
        </p>
        <p className="Detailsyp">
          <b>Total Mentored Sessions: - </b> {mentorData.totalMentoredSessions}
        </p>
        <button
          onClick={() => {
            navigate("/mentorhome");
          }}
          id="Btnofbthef"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}

export default ViewMentorProfile;
