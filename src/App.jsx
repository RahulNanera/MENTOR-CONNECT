import React from "react";
import { Route, Routes } from "react-router-dom";
import UserLoginSignup from "./components/UserLoginSingup/UserLoginSingup";
import MentorLoginSignup from "./components/MentorLoginSignup/MentorLoginSignup";
import Home from "./pages/Home";
import { ToastContainer } from "react-toastify";
import UserHome from "./pages/UserHome";
import MentorHome from "./pages/MentorHome";
import ViewMentorProfile from "./pages/ViewMentorProfile";
import ViewUserProfile from "./pages/ViewUserProfile";
import JoinMeetingDescription from "./components/JoinMeetingDescription/JoinMeetingDescription";
import MentorDetails from "./components/MentorDetails/MentorDetails";
import HelpUser from "./components/HelpUser/HelpUser";
import AddLibrary from "./pages/AddLibrary";
import ViewDownloadLibrary from "./pages/ViewDownloadLibrary";
import AddAssignment from "./pages/AddAssignment";
import ViewAssignments from "./pages/ViewAssignments";
import ErrorPage from "./components/ErrorPage/ErrorPage";
import MenteeRewards from "./components/MenteeRewards/MenteeRewards";

const App = () => {
  return (
    <div className="app">
      <ToastContainer />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/userLoginSignup" element={<UserLoginSignup />} />
        <Route path="/mentorLoginSignup" element={<MentorLoginSignup />} />
        <Route path="/mentorhome" element={<MentorHome />} />
        <Route path="/viewmentorprofile" element={<ViewMentorProfile />} />
        <Route path="/mentor/:mentorId" element={<MentorDetails />} />
        <Route path="/addlibrary" element={<AddLibrary />} />
        <Route path="/viewassignments" element={<ViewAssignments />} />
        <Route path="/userhome" element={<UserHome />} />
        <Route path="/viewuserprofile" element={<ViewUserProfile />} />
        <Route path="/joinmeetingdesc" element={<JoinMeetingDescription />} />
        <Route path="/helpbooking" element={<HelpUser />} />
        <Route path="/userlibrary" element={<ViewDownloadLibrary />} />
        <Route path="/addassignments" element={<AddAssignment />} />
        <Route path="menteerewards" element={<MenteeRewards />} />
        <Route path="/*" element={<ErrorPage />} />
      </Routes>
    </div>
  );
};

export default App;
