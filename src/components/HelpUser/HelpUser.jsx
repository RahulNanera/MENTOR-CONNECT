import React from "react";
import "./HelpUser.css";
import { useNavigate } from "react-router-dom";

const HelpUser = () => {
  const navigate = useNavigate();

  return (
    <div>
      <button className="join-btn" onClick={() => navigate("/userhome")}>
        Back to Home
      </button>
      <p id="st">
        1. Lorem ipsum dolor sit amet consectetur adipisicing elit. Sequi, et!
        <br />
        2. Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ex, aut?
        <br />
        3. Lorem ipsum dolor sit amet consectetur adipisicing elit. Harum, quas!
        <br />
        4. Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptate,
        suscipit.
        <br />
        5. Lorem ipsum dolor sit amet consectetur adipisicing elit. Placeat,
        quibusdam?
        <br />
      </p>
    </div>
  );
};

export default HelpUser;
