import React, { useState } from "react";
import "./CSS/AddAssignment.css";
import { TextField, Button } from "@mui/material";
import { toast } from "react-toastify";
import axios from "axios";
import "react-toastify/ReactToastify.css";
import MYwp from "../assets/logo-png.png";

const AddAssignment = () => {
  const [Title, SetTitle] = useState("");
  const [File, SetFile] = useState(null);

  const HandleFileChange = (e) => {
    SetFile(e.target.files[0]);
  };

  const HandleAddAssignment = async () => {
    if (!Title || !File) {
      toast("Please provide both a book title and a file.");
      return;
    }

    const formData = new FormData();
    formData.append("title", Title);
    formData.append("assignment", File);

    try {
      const result = await axios.post(
        "http://localhost:3000/Upload-assignments",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      console.log(result);
      SetTitle("");
      SetFile(null);
      toast("Assignment added successfully!");
    } catch (error) {
      console.error("Error uploading assignment", error);
      toast("Failed to add assignment.");
    }
  };

  return (
    <div className="AddAssignment">
      <img src={MYwp} alt="Logo" className="MyWphoto" />
      <h1 id="LibrarYH1">Library</h1>
      <div className="add-assignment-section">
        <h2 id="assh2">Assignment</h2>
        <TextField
          label="Assignment Title"
          variant="standard"
          value={Title}
          onChange={(e) => SetTitle(e.target.value)}
          required
        />
        <input
          type="file"
          accept=".pdf,.epub"
          onChange={HandleFileChange}
          style={{ marginTop: "20px" }}
          className="fileinput"
        />
        <Button
          variant="contained"
          color="primary"
          onClick={HandleAddAssignment} // Fixed method name
          style={{ marginTop: "20px" }}
        >
          Submit
        </Button>
      </div>
    </div>
  );
};

export default AddAssignment;
