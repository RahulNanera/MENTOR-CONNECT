import React, { useEffect, useState } from "react";
import axios from "axios";
import { Button, TextField } from "@mui/material";
import { toast } from "react-toastify";
import "react-toastify/ReactToastify.css";
import WTP from "../assets/logo-png.png";
import "./CSS/ViewDownloadLibrary.css";
import SearchIcon from "@mui/icons-material/Search";
import { IconButton } from "@mui/material";

const ViewDownloadLibrary = () => {
  const [library, setLibrary] = useState([]);
  const [searchTerm, setSearchTerm] = useState(""); // State for search input

  // Define fetchLibrary function
  const fetchLibrary = async () => {
    try {
      const result = await axios.get(`http://localhost:3000/get-files`, {
        params: { search: searchTerm }, // Pass search term as query parameter
      });
      setLibrary(result.data);
    } catch (error) {
      toast.error("Failed to fetch books.");
      console.error(error);
    }
  };

  useEffect(() => {
    // Fetch all books from the server initially
    fetchLibrary();
  }, [searchTerm]); // Refetch when searchTerm changes

  const handleDownload = (filename) => {
    window.open(`http://localhost:3000/Files/${filename}`, "_blank");
  };

  return (
    <div className="view-download-library">
      <img src={WTP} alt="Website Home" className="website-home-image" />
      <h1 className="library-heading">Library</h1>

      {/* Search Bar */}
      <div className="search-bar">
        <TextField
          label="Search by title"
          variant="outlined"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <IconButton onClick={fetchLibrary}>
        <SearchIcon className="searchicon" />
      </IconButton>

      <div className="table-container">
        {library.length === 0 ? (
          <p>No books available for download.</p>
        ) : (
          <table className="books-table">
            <thead>
              <tr>
                <th>Sr. No.</th>
                <th>Title</th>
                <th>Download</th>
              </tr>
            </thead>
            <tbody>
              {library.map((book, index) => (
                <tr key={index} className="book-row">
                  <td>{index + 1}</td>
                  <td>{book.title}</td>
                  <td>
                    <Button
                      variant="contained"
                      color="primary"
                      onClick={() => handleDownload(book.PDF)}
                    >
                      Download
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default ViewDownloadLibrary;
