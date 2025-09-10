import React, { useState } from "react";
import "./MentorLoginSignup.css";
import { toast } from "react-toastify";
import "react-toastify/ReactToastify.css";
import { useNavigate } from "react-router-dom";
import {
  FaUser,
  FaLock,
  FaEnvelope,
  FaImage,
  FaCalendarAlt,
  FaGlobe,
  FaMapMarkerAlt,
  FaLanguage,
  FaTags,
  FaMale,
  FaFemale,
  FaGenderless,
} from "react-icons/fa";

const MentorLoginSignup = () => {
  const [state, setState] = useState("Sign Up");
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
    photo: null,
    expertise: [],
    languages: [],
    category: "",
    state: "",
    city: "",
    gender: "",
    mentorURL: "",
    yearsOfExperience: "",
  });
  const navigate = useNavigate();

  const validatePassword = (password) => {
    const minLength = 5;
    const hasNumber = /\d/;
    const hasUppercase = /[A-Z]/;
    const hasLowercase = /[a-z]/;

    if (password.length < minLength) {
      return "Password must be at least 5 characters long.";
    }
    if (!hasNumber.test(password)) {
      return "Password must contain at least one number.";
    }
    if (!hasUppercase.test(password)) {
      return "Password must contain at least one uppercase letter.";
    }
    if (!hasLowercase.test(password)) {
      return "Password must contain at least one lowercase letter.";
    }
    return null; // Valid password
  };

  const login = async () => {
    try {
      const response = await fetch("http://localhost:3000/mentorlogin", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
        }),
      });

      const responseData = await response.json();

      if (responseData.token) {
        localStorage.setItem("mentor-token", responseData.token);
        localStorage.setItem("mentorURL", responseData.mentorURL);
        navigate("/mentorhome");
        toast.success("Login successfully!");
      } else {
        toast.error(responseData.errors || "Login failed");
      }
    } catch (error) {
      console.log(error);
      toast.error("An error occurred");
    }
  };

  const signup = async () => {
    const passwordError = validatePassword(formData.password);
    if (passwordError) {
      toast.error(passwordError);
      return;
    }
    try {
      const form = new FormData();
      form.append("name", formData.name);
      form.append("username", formData.username);
      form.append("email", formData.email);
      form.append("password", formData.password);
      form.append("languages", formData.languages.join(","));
      form.append("expertise", formData.expertise);
      form.append("mentorURL", formData.mentorURL);
      form.append("category", formData.category);
      form.append("state", formData.state);
      form.append("city", formData.city);
      form.append("gender", formData.gender);
      form.append("yearsOfExperience", formData.yearsOfExperience);
      if (formData.photo) {
        form.append("image", formData.photo);
      }

      const response = await fetch("http://localhost:3000/mentorsignup", {
        method: "POST",
        body: form,
      });

      const responseData = await response.json();

      if (responseData.token) {
        localStorage.setItem("mentor-token", responseData.token);
        localStorage.setItem("mentorURL", loginResponse.mentorURL);
        navigate("/mentorhome");
        toast.success("Signup successfully!");
      } else {
        toast.error(responseData.errors || "Signup failed");
      }
    } catch (error) {
      console.log(error);
      toast.error("An error occurred");
    }
  };

  const handleChange = (e) => {
    const { id, value, files } = e.target;
    if (id === "photo") {
      setFormData((prevData) => ({
        ...prevData,
        photo: files[0],
      }));
    } else {
      setFormData((prevData) => ({
        ...prevData,
        [id]: value,
      }));
    }
  };

  const handleArrayChange = (e) => {
    const { value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      languages: value.split(",").map((item) => item.trim()),
    }));
  };

  return (
    <div className="mentorloginsignup">
      <div className="loginContainer">
        <h1 id="State1">{state}</h1>
        {state === "Sign Up" && (
          <>
            <div className="input-group">
              <FaUser className="icon" />
              <input
                value={formData.name}
                onChange={handleChange}
                type="text"
                id="name"
                placeholder="Your Name"
                className="signup-only"
              />
            </div>
            <div className="input-group">
              <FaUser className="icon" />
              <input
                value={formData.username}
                onChange={handleChange}
                type="text"
                id="username"
                placeholder="Username"
                className="signup-only"
              />
            </div>
            <div className="input-group">
              <FaImage className="iconimg" />
              <input
                onChange={handleChange}
                type="file"
                id="photo"
                placeholder="Profile Photo (Optional)"
                className="signup-only"
              />
            </div>
            <div className="input-group">
              <FaLanguage className="icon" />
              <input
                value={formData.languages.join(",")}
                onChange={handleArrayChange}
                type="text"
                id="languages"
                placeholder="Languages (comma separated)"
                className="signup-only"
              />
            </div>
            <div className="input-group">
              <FaTags className="icon" />
              <input
                value={formData.expertise}
                onChange={handleChange}
                type="text"
                id="expertise"
                placeholder="Areas of Expertise (comma separated)"
              />
            </div>
            <div className="input-group">
              <FaGlobe className="icon" />
              <input
                value={formData.category}
                onChange={handleChange}
                type="text"
                id="category"
                placeholder="Category"
                className="signup-only"
              />
            </div>
            <div className="input-group">
              <FaMapMarkerAlt className="icon" />
              <input
                value={formData.state}
                onChange={handleChange}
                type="text"
                id="state"
                placeholder="State"
                className="signup-only"
              />
            </div>
            <div className="input-group">
              <FaMapMarkerAlt className="icon" />
              <input
                value={formData.city}
                onChange={handleChange}
                type="text"
                id="city"
                placeholder="City"
                className="signup-only"
              />
            </div>
            <div className="input-group">
              <FaGenderless className="icon" />
              <select
                id="gender"
                placeholder="Gender"
                className="signup-only"
                value={formData.gender}
                onChange={handleChange}
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </>
        )}
        <div className="input-group">
          <FaEnvelope className="icon" />
          <input
            value={formData.email}
            onChange={handleChange}
            type="email"
            id="email"
            placeholder="Email"
          />
        </div>
        <div className="input-group">
          <FaLock className="icon" />
          <input
            value={formData.password}
            onChange={handleChange}
            type="password"
            id="password"
            placeholder="Password"
          />
        </div>
        {state === "Sign Up" && (
          <>
            <button
              onClick={() => {
                window.open(
                  "https://calendly.com/",
                  "_blank",
                  "noopener,noreferrer"
                );
              }}
              id="btn5"
              className="btn"
            >
              Go to Calendly
            </button>
            <div className="input-group">
              <FaCalendarAlt className="icon" />
              <input
                type="text"
                id="mentorURL"
                value={formData.mentorURL}
                onChange={handleChange}
                placeholder="Calendly URL"
                className="url"
              />
            </div>
            <div id="descpforcalendly">
              For this field, click on the "go to calendly", create an account
              there and paste the URL provided by them here.
            </div>
          </>
        )}
        <button
          id="btn4"
          className="btn"
          onClick={state === "Sign Up" ? signup : login}
        >
          {state === "Sign Up" ? "Sign Up" : "Login"}
        </button>
        <p className="conditionp">
          {state === "Sign Up"
            ? "Already have an account  ? "
            : "Don't have an account? "}
          <span
            onClick={() => setState(state === "Sign Up" ? "Login" : "Sign Up")}
            style={{ color: "#0b5ed7", cursor: "pointer" }}
          >
            {state === "Sign Up" ? "Login" : "Sign Up"}
          </span>
        </p>
        {state === "Sign Up" && (
          <>
            <p id="ty">
              By continuing, I agree to the terms of use & privacy policy
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default MentorLoginSignup;
