import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./CSS/MentorHome.css";
import prophoto from "../assets/logo-png.png";
import Footer from "../components/Footer/Footer";
import { FaBars, FaTimes } from "react-icons/fa"; // Icons for menu
import { FaUser } from "react-icons/fa";
import { IoMdHelp } from "react-icons/io";
import { FaVideo } from "react-icons/fa";
import { IoLibrary } from "react-icons/io5";
import { SlCalender } from "react-icons/sl";
import { MdAssignment } from "react-icons/md";
import Dashboard from "../components/Dashboard/Dashboard";

const MentorHome = () => {
  const [menuOpen, setMenuOpen] = useState(false); // Manage menu state
  const [sidebar, setSidebar] = useState(true);
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("mentor-token");
    navigate("/");
  };

  return (
    <div className="userhome">
      <header className={`Header ${menuOpen ? "open" : ""}`}>
        <img src={prophoto} alt="Logo" className="loGo" />
        <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>
        <nav>
          <span className="close-icon" onClick={() => setMenuOpen(false)}>
            <FaTimes />
          </span>
          <button onClick={logout}>Logout</button>
        </nav>
      </header>

      <div className="shortcut-links">
        <div style={{ display: sidebar ? "block" : "none" }}>
          <div className="side-link">
            <FaUser
              onClick={() => {
                navigate("/viewmentorprofile");
              }}
              style={{ fontSize: "25px" }}
            />
            <p className="iconsoforsidebar">Profile</p>
          </div>
          <div className="side-link">
            <FaVideo
              onClick={() => navigate("/joinmeetingdesc")}
              style={{ fontSize: "30px" }}
            />
            <p className="iconspforsidebar">Join Meeting</p>
          </div>
          <div className="side-link">
            <IoLibrary
              onClick={() => {
                navigate("/addlibrary");
              }}
              style={{ fontSize: "30px" }}
            />
            <p className="iconspforsidebar">Library </p>
          </div>
          <div className="side-link">
            <MdAssignment
              onClick={() => {
                navigate("/viewassignments");
              }}
              style={{ fontSize: "30px" }}
            />
            <p className="iconspforsidebar">Assignment </p>
          </div>
          <div className="side-link">
            <SlCalender
              onClick={() => {
                window.open(
                  "https://calendly.com/",
                  "_blank",
                  "noopener,noreferrer"
                );
              }}
              style={{ fontSize: "25px" }}
            />
            <p className="iconspforsidebar">View Booking</p>
          </div>
          <div className="side-link">
            <IoMdHelp
              onClick={() => navigate("/helpbooking")}
              style={{ fontSize: "25px" }}
            />
            <p className="iconspforsidebar">Help</p>
          </div>
        </div>
        <div style={{ display: sidebar ? "none" : "block" }}>
          <FaUser style={{ fontSize: "25px", cursor: "pointer" }} />
          <IoMdHelp style={{ fontSize: "30px", cursor: "pointer" }} />
          <FaVideo style={{ fontSize: "28px", cursor: "pointer" }} />
          <MdAssignment style={{ fontSize: "28px", cursor: "pointer" }} />
          <IoLibrary style={{ fontSize: "28px", cursor: "pointer" }} />
        </div>
      </div>
      <Dashboard />
      <Footer />
    </div>
  );
};

export default MentorHome;
