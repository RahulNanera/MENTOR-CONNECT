import React, { useState } from "react";
import "./CSS/AddLibrary.css";
import { TextField, Button } from "@mui/material";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";
import WH from "../assets/logo-png.png";

const Library = () => {
  const [title, setTitle] = useState("");
  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleAddBook = async () => {
    if (!title || !file) {
      toast("Please provide both a book title and a file.");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("file", file);

    try {
      const result = await axios.post(
        "http://localhost:3000/Upload-files",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      console.log(result);
      setTitle("");
      setFile(null);
      toast("Book added successfully!");
    } catch (error) {
      toast.error("Error uploading file.");
    }
  };

  return (
    <div className="AddLibrary">
      <img src={WH} alt="Website Home" className="hhh" />
      <h1 id="LibraryH1">Library</h1>

      <div className="add-book-section">
        <h2>Add New Resources</h2>
        <TextField
          label="Book Title"
          variant="standard"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          fullWidth
          required
        />
        <input type="file" accept=".pdf,.epub" onChange={handleFileChange} />
        <Button variant="contained" onClick={handleAddBook}>
          Add Book
        </Button>
      </div>
    </div>
  );
};

export default Library;
