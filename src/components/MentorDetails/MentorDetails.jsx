import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./MentorDetails.css";
import Rating from "../Rating/Rating";
import { useNavigate } from "react-router-dom";
import AllPhotos from "../../Images/AllPhotos";
import MYPROFILEPHOTO from "../../assets/Sujal.jpeg";

const MentorDetails = () => {
  const { mentorId } = useParams();
  const [mentor, setMentor] = useState(null);
  const navigate = useNavigate();

  const mentorURL = localStorage.getItem("mentorURL");

  useEffect(() => {
    const fetchMentorDetails = async () => {
      try {
        const response = await fetch(
          `http://localhost:3000/getmentor/${mentorId}`
        );
        const data = await response.json();
        setMentor(data);
      } catch (error) {
        console.error("Error fetching mentor details:", error);
      }
    };

    fetchMentorDetails();
  }, [mentorId]);

  if (!mentor) {
    return <p>Loading...</p>;
  }

  // Assign a unique image based on mentorId
  const index = parseInt(mentorId) % AllPhotos.length;

  return (
    <div className="Mentor-profile-container">
      <div className="Imgdiv">
        <img src={MYPROFILEPHOTO} alt="Mentor's Photo" id="MphotoProfile" />
        <Rating className="Rating-container" />
      </div>
      <div id="Descdiv">
        <p className="detailsNameP">{mentor.name}</p>
        <p className="detailp">{mentor.username}</p>
        <p className="detailp">{mentor.email}</p>
        <p className="detailsp">
          <b>Languages: - </b> {mentor.languages.join(", ")}
        </p>
        <p className="detailsp">
          <b>Expertise: - </b> {mentor.expertise.join(", ")}
        </p>
        <p className="detailsp">
          <b>Category: - </b> {mentor.category}
        </p>
        <p className="detailsp">
          <b>State: - </b> {mentor.state}
        </p>
        <p className="detailsp">
          <b>City : - </b>
          {mentor.city}
        </p>
        <p className="detailsgp">
          <b>Gender: - </b> {mentor.gender}
        </p>
        <p className="detailsyp">
          <b>Years of Experience: - </b> {mentor.yearsOfExperience}
        </p>
        <p className="detailsyp">
          <b>Total Mentored Sessions: - </b> {mentor.totalMentoredSessions} 10
        </p>
        <button
          onClick={() => {
            window.open(`${mentor.mentorURL}`, "_blank", "noopener,noreferrer");
          }}
          id="Btnofbth"
        >
          Book Slot
        </button>
        <button
          onClick={() => {
            navigate("/userhome");
          }}
          id="Btnofbthe"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default MentorDetails;
