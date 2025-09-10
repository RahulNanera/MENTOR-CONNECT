import React from "react";
import "./UserLoginSignup.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { toast } from "react-toastify";
import "react-toastify/ReactToastify.css";
import { FaUser } from "react-icons/fa";
import { MdInsertPhoto } from "react-icons/md";
import { LuLanguages } from "react-icons/lu";
import { MdEmail } from "react-icons/md";
import { RiLockPasswordLine } from "react-icons/ri";

const UserLoginSingup = () => {
  const [state, setState] = useState("Sign Up");
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
    photo: null,
    languages: [],
  });
  const navigate = useNavigate();

  const validatePassword = (password) => {
    const minLength = 8;
    const hasNumber = /\d/;
    const hasUppercase = /[A-Z]/;
    const hasLowercase = /[a-z]/;

    if (password.length < minLength) {
      return "Password must be at least 8 characters long.";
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
    return null;
  };

  const login = async () => {
    try {
      const response = await fetch("http://localhost:3000/userlogin", {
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
      console.log("Login Response:", responseData);

      if (responseData.token) {
        localStorage.setItem("user-token", responseData.token);
        navigate("/userhome");
        toast.success("Login successfully !");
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
      form.append("photo", formData.photo);

      const response = await fetch("http://localhost:3000/usersignup", {
        method: "POST",
        body: form,
      });

      const responseData = await response.json();
      console.log("Signup Response:", responseData); // Add this line

      if (responseData.token) {
        localStorage.setItem("user-token", responseData.token);
        navigate("/userhome");
        toast.success("Signup successfully !");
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
        [id]: files[0],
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
    <div className="userloginsignup">
      <div className="logincontainer">
        <h1 id="state1">{state}</h1>
        {state === "Sign Up" && (
          <>
            <div className="input-field">
              <input
                value={formData.name}
                onChange={handleChange}
                type="text"
                id="name"
                placeholder="Your Name"
                className="signup-only"
              />
              <FaUser className="ian" />
            </div>

            <div className="input-field">
              <input
                value={formData.username}
                onChange={handleChange}
                type="text"
                id="username"
                placeholder="Username"
                className="signup-only"
              />
              <FaUser className="ia" />
            </div>
            <div className="input-field">
              <input
                value={formData.photo}
                onChange={handleChange}
                type="file"
                id="photo"
                placeholder="Profile Photo (Optional)"
                className="signup-only"
              />
              <MdInsertPhoto className="iai" />
            </div>

            <div className="input-field">
              <input
                value={formData.languages.join(",")}
                onChange={handleArrayChange}
                type="text"
                id="languages"
                placeholder="Languages (comma separated)"
                className="signup-only"
              />
              <LuLanguages className="ial" />
            </div>
          </>
        )}
        <div className="input-field">
          <input
            value={formData.email}
            onChange={handleChange}
            type="text"
            id="email"
            placeholder="Email Address"
            className="signup-only"
          />
          <MdEmail className="iae" />
        </div>

        <div className="input-field">
          <input
            value={formData.password}
            onChange={handleChange}
            type="password"
            id="password"
            placeholder="Password"
            className="signup-only"
          />
          <RiLockPasswordLine className="iap" />
        </div>

        <button
          onClick={() => {
            state === "Login" ? login() : signup();
          }}
          id="bn4"
        >
          {state}
        </button>
        {state === "Sign Up" ? (
          <p id="epy">
            Already have an account ?
            <span onClick={() => setState("Login")}>Login here</span>
          </p>
        ) : (
          <p id="epy">
            Create an account ?
            <span onClick={() => setState("Sign Up")}>Click here</span>
          </p>
        )}
        {state === "Sign Up" && (
          <>
            <p id="tpy">
              By continuing, I agree to the terms of use & privacy policy
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default UserLoginSingup;
