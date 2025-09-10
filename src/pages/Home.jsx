import React from "react";
import "./CSS/Home.css";
import { useNavigate } from "react-router-dom";
import HomePhoto from "../assets/websiteHome.png";
import MentorWebsitePhoto from "../assets/logo-png.png";

const Home = () => {
  const navigate = useNavigate();
  return (
    <div className="home">
      <nav>
        <img
          className="Home-image"
          src={MentorWebsitePhoto}
          alt="Mentor Connect Homepage"
        />
      </nav>
      <h1 className="home-title">Welcome to Mentor Connect</h1>
      <div className="imageparagraph">
        <p id="mentorhomep">
          At Mentor Connect, we believe in the power of mentorship to shape the
          future. Our platform connects aspiring individuals with experienced
          mentors across various industries, offering personalized guidance and
          support. Whether you're looking to develop new skills, advance your
          career, or seek advice, our mentors are here to help. With our
          easy-to-use slot booking system and integrated video call feature,
          connecting with the right mentor has never been easier. Join us on a
          journey of growth, learning, and success.
        </p>
        <img className="image" src={HomePhoto} alt="Mentor Connect Homepage" />
      </div>
      <div className="button-container">
        <button
          className="login-btn"
          onClick={() => navigate("/userLoginSignup")}
        >
          Login as Mentee
        </button>
        <button
          className="secondary-login-btn"
          onClick={() => navigate("/mentorLoginSignup")}
        >
          Login as Mentor
        </button>
      </div>
    </div>
  );
};

export default Home;
