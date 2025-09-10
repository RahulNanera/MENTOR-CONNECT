import React from "react";
import "./JoinMeetingdescription.css";

const JoinMeetingDescription = () => {
  const handleJoinMeeting = () => {
    window.location.href = "https://video-audio-call.vercel.app/";
  };

  return (
    <div className="meeting-container">
      <button className="join-btn" onClick={handleJoinMeeting}>
        Join Meeting
      </button>
      <p id="steps">
        1 . After clicking on join meeting button follow below steps : <br />
        2 . Please enter create room code which is already provided in your mail
        . <br />
        3 . Click on create room button . <br />
        4 . Make sure your camera and microphone are enabled for the best
        experience . <br />
        5 . Click on join meeting button and enjoy your session .
        <br />
      </p>
    </div>
  );
};

export default JoinMeetingDescription;
