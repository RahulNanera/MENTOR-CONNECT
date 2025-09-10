import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./CSS/UserHome.css";
import ProPhoto from "../assets/logo-png.png";
import Footer from "../components/Footer/Footer";
import AllPhotos from "../Images/AllPhotos";
import { FaBars, FaTimes } from "react-icons/fa";
import { FaUser } from "react-icons/fa";
import { IoMdHelp } from "react-icons/io";
import { FaVideo } from "react-icons/fa";
import { MdAssignment } from "react-icons/md";
import { IoLibrary } from "react-icons/io5";
import MYPP from "../assets/Rahul.jpg";

const UserHome = () => {
  const [mentors, setMentors] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState(""); // Changed to single-select
  const [selectedExperience, setSelectedExperience] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [sidebar, setSidebar] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMentors = async () => {
      try {
        const query = [];
        if (searchTerm) query.push(`search=${encodeURIComponent(searchTerm)}`);
        if (selectedCategory)
          query.push(`category=${encodeURIComponent(selectedCategory.trim())}`);
        if (selectedLanguage)
          query.push(`language=${encodeURIComponent(selectedLanguage.trim())}`);
        if (selectedExperience)
          query.push(
            `experience=${encodeURIComponent(selectedExperience.trim())}`
          );
        const queryString = query.length > 0 ? `?${query.join("&")}` : "";

        const response = await fetch(
          `http://localhost:3000/getmentors${queryString}`,
          {
            headers: {
              "Content-Type": "application/json",
            },
          }
        );
        const data = await response.json();
        setMentors(data.data.slice(0, 6)); // Slice to get only the first 6 mentors
      } catch (error) {
        console.error("Error fetching mentors:", error);
      }
    };

    fetchMentors();
  }, [searchTerm, selectedCategory, selectedLanguage, selectedExperience]);

  const logout = () => {
    localStorage.removeItem("user-token");
    navigate("/");
  };

  const handleCategoryChange = (event) => {
    setSelectedCategory(event.target.value.toLowerCase());
  };

  const handleLanguageChange = (event) => {
    setSelectedLanguage(event.target.value);
  };

  const handleExperienceChange = (event) => {
    setSelectedExperience(event.target.value);
  };

  return (
    <div className="userhome">
      <header className={`HEADER ${menuOpen ? "open" : ""}`}>
        <img src={ProPhoto} alt="Logo" className="LOGO" />
        <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>
        <nav>
          <span className="close-icon" onClick={() => setMenuOpen(false)}>
            <FaTimes />
          </span>
          <button id="logoutBTN" onClick={logout}>
            Logout
          </button>
        </nav>
      </header>

      <div className="shortcut-links">
        <div style={{ display: sidebar ? "block" : "none" }}>
          <div className="side-link">
            <FaUser
              onClick={() => {
                navigate("/menteerewards");
              }}
              style={{ fontSize: "25px" }}
            />
            <p className="iconsoforsidebar">Profile</p>
          </div>
          <div className="side-link">
            <IoLibrary
              onClick={() => {
                navigate("/userlibrary");
              }}
              style={{ fontSize: "30px" }}
            />
            <p className="iconspforsidebar">Library </p>
          </div>
          <div className="side-link">
            <FaVideo
              onClick={() => navigate("/joinmeetingdesc")}
              style={{ fontSize: "30px" }}
            />
            <p className="iconspforsidebar">Join Meeting</p>
          </div>
          <div className="side-link">
            <MdAssignment
              onClick={() => {
                navigate("/addassignments");
              }}
              style={{ fontSize: "30px" }}
            />
            <p className="iconspforsidebar">Assignment </p>
          </div>
          <div className="side-link">
            <IoMdHelp
              onClick={() => navigate("/helpbooking")}
              style={{ fontSize: "25px" }}
            />
            <p className="iconspforsidebar">Help</p>
          </div>
        </div>
      </div>

      <h3>Available Mentors</h3>
      <input
        type="text"
        placeholder="Search mentors..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-input"
      />

      <div className="filter-section">
        {/* Dropdown for selecting categories */}
        <div className="filter-dropdown">
          <label htmlFor="category-select">Category:</label>
          <select
            id="category-select"
            value={selectedCategory}
            onChange={handleCategoryChange}
          >
            <option value="">All Categories</option>
            <option value="Leadership">Leadership</option>
            <option value="Self-Awareness">Self-Awareness</option>
            <option value="Fitness and Exercise Science">
              Fitness and Exercise Science
            </option>
            <option value="Marketing">Marketing</option>
            <option value="Mental Health and Counseling">
              Mental Health and Counseling
            </option>
            <option value="Data Science and Analytics">
              Data Science and Analytics
            </option>
            <option value="Cyber Security">Cyber Security</option>
          </select>
        </div>

        {/* Single-select dropdown for languages */}
        <div className="filter-dropdown">
          <label htmlFor="language-select">Language:</label>
          <select
            id="language-select"
            value={selectedLanguage}
            onChange={handleLanguageChange}
          >
            <option value="">All Languages</option>
            <option value="English">English</option>
            <option value="Spanish">Spanish</option>
            <option value="French">French</option>
            {/* Add more languages here */}
          </select>
        </div>

        {/* Dropdown for experience with year ranges */}
        <div className="filter-dropdown">
          <label htmlFor="experience-select">Experience Level:</label>
          <select
            id="experience-select"
            value={selectedExperience}
            onChange={handleExperienceChange}
          >
            <option value="">All Levels</option>
            <option value="1-2 years">1-2 years</option>
            <option value="3-5 years">3-5 years</option>
            <option value="6-10 years">6-10 years</option>
            <option value="10+ years">10+ years</option>
          </select>
        </div>
      </div>

      <div>
        <button className="filter-btn">Filter</button>
      </div>

      <div className="mentors-list">
        <div className="mentor-list-container">
          {mentors.length > 0 ? (
            mentors.map((mentor, index) => (
              <Link
                style={{ textDecoration: "none" }}
                to={`/mentor/${mentor._id}`}
                className="mentor-item"
                key={mentor._id}
              >
                <img
                  src={AllPhotos[index % AllPhotos.length]}
                  alt="Mentor's Photo"
                  className="mentor-photo"
                />
                <h4>{mentor.name}</h4>
                <p>
                  <b>Expertise</b>: - {mentor.expertise.join(", ")}
                </p>
                <p>
                  <b>Category</b>: - {mentor.category}
                </p>
                <p>
                  When your selection of date and slot is completed, you will
                  receive a unique room code that is used to join the meeting on
                  the Calendly website.
                </p>
                <button
                  onClick={() => {
                    window.open(
                      `${mentor.mentorURL}`,
                      "_blank",
                      "noopener,noreferrer"
                    );
                  }}
                  className="book-slot-btn"
                >
                  Book Slot
                </button>
              </Link>
            ))
          ) : (
            <p id="nomid">No mentors are available for the selected filters.</p>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default UserHome;
