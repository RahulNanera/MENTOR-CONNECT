import React, { useEffect, useState } from "react";
import "./CSS/ViewAssignments.css";
import axios from "axios";
import P from "../assets/logo-png.png";

const ViewAssignments = () => {
  const [assignments, setAssignments] = useState([]);

  // Fetch assignments when component mounts
  useEffect(() => {
    const fetchAssignments = async () => {
      try {
        const response = await axios.get("http://localhost:3000/assignments");
        console.log("API Response:", response.data); // Check if Title is present
        setAssignments(response.data);
      } catch (error) {
        console.error("Error fetching assignments:", error);
      }
    };

    fetchAssignments();
  }, []);

  return (
    <div className="ViewAssignments">
      <img src={P} alt="Website Home" className="website-Home-Image" />
      <h1 className="assignment-heading">View Assignments</h1>
      <div className="assignments-list">
        {Array.isArray(assignments) && assignments.length > 0 ? (
          assignments.map((assignment, index) => (
            <div className="assignment-card" key={index}>
              {/* <h3>Title: {assignment.Title}</h3>{" "} */}
              {/* This should display the title */}
              <p>File Name: {assignment.Title}</p> {/* Display File Name */}
              {/* Display File Name */}
              <a
                href={`/Assignments/${assignment.Assignment}`}
                download={assignment.Title}
                className="download-btn"
              >
                Download Assignment
              </a>
            </div>
          ))
        ) : (
          <p>No assignments available.</p>
        )}
      </div>
    </div>
  );
};

export default ViewAssignments;
