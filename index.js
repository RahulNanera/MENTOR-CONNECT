const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const PORT = 3000;

const app = express();

app.use(express.json());
app.use(cors());
app.use("/Files", express.static("Files"));

async function main() {
  await mongoose.connect("mongodb://localhost:27017/MENTOR-CONNECT");
}

main()
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((error) => {
    console.error(error);
  });

app.get("/", (req, res) => {
  res.send("Hello ChatApp !");
});

// Mentor //
const mentorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  username: { type: String, required: true },
  email: { type: String, required: true },
  password: { type: String, required: true },
  languages: [String],
  expertise: [String],
  image: { type: String },
  mentorURL: { type: String },
  category: { type: String, required: true },
  state: { type: String, required: true },
  city: { type: String, required: true },
  gender: { type: String, required: true },
  yearsOfExperience: {
    type: Number,
    required: true,
  },
  totalMentoredSessions: {
    type: Number,
  },
});

const Mentor = mongoose.model("Mentor", mentorSchema);

const uploadDir = path.join(__dirname, "upload/images");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: uploadDir,
  filename: (req, file, cb) => {
    console.log(req);
    cb(
      null,
      `${file.fieldname}_${Date.now()}${path.extname(file.originalname)}`
    );
  },
});

const upload = multer({ storage: storage });

app.use("/upload", express.static(path.join(__dirname, "upload")));

app.post("/mentorsignup", upload.single("image"), async (req, res) => {
  try {
    const {
      name,
      username,
      email,
      password,
      languages,
      expertise,
      mentorURL,
      category,
      state,
      city,
      gender,
      yearsOfExperience,
      totalMentoredSessions,
    } = req.body;
    const image = req.file ? req.file.path : "";

    const languagesArray = languages
      ? languages.split(",").map((lang) => lang.trim())
      : [];
    const expertiseArray = expertise
      ? expertise.split(",").map((exp) => exp.trim())
      : [];

    const check = await Mentor.findOne({ email });
    if (check) {
      return res.status(400).json({ errors: "User already exists" });
    }

    const mentor = new Mentor({
      name,
      username,
      email,
      password,
      languages: languagesArray,
      expertise: expertiseArray,
      image,
      mentorURL,
      category,
      state,
      city,
      gender,
      yearsOfExperience,
      totalMentoredSessions,
    });

    await mentor.save();

    const data = {
      mentor: {
        id: mentor._id,
      },
    };

    const token = jwt.sign(data, "mentor", { expiresIn: "1h" });
    res.json({
      token,
      username: mentor.username,
      email: mentor.email,
      image: mentor.image,
      mentorURL: mentor.mentorURL,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

app.post("/mentorlogin", async (req, res) => {
  try {
    const mentor = await Mentor.findOne({ email: req.body.email });
    if (!mentor) {
      return res.status(400).json({ errors: "Incorrect email or password" });
    }

    const passwordMatch = req.body.password === mentor.password;
    if (!passwordMatch) {
      return res.status(400).json({ errors: "Incorrect email or password" });
    }

    const data = {
      mentor: {
        id: mentor._id,
      },
    };
    const token = jwt.sign(data, "mentor", { expiresIn: "1h" });
    return res.json({
      token,
      name: mentor.name,
      username: mentor.username,
      email: mentor.email,
      image: mentor.image,
      category: mentor.category,
      mentorURL: mentor.mentorURL,
      state: mentor.state,
      city: mentor.city,
      gender: mentor.gender,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
});

// Fetch mentor profile
app.get("/mentorProfile", async (req, res) => {
  try {
    const token = req.headers.authorization.split(" ")[1];
    const decoded = jwt.verify(token, "mentor");
    const mentor = await Mentor.findById(decoded.mentor.id);

    if (!mentor) {
      return res.status(404).json({ errors: "Mentor not found" });
    }

    res.json({
      name: mentor.name,
      username: mentor.username,
      email: mentor.email,
      image: mentor.image,
      languages: mentor.languages,
      expertise: mentor.expertise,
      mentorURL: mentor.mentorURL,
      category: mentor.category,
      state: mentor.state,
      city: mentor.city,
      gender: mentor.gender,
      yearsOfExperience: mentor.yearsOfExperience,
      totalMentoredSessions: mentor.totalMentoredSessions,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Update mentor profile
app.put("/mentorProfile", upload.single("image"), async (req, res) => {
  try {
    const token = req.headers.authorization.split(" ")[1];
    const decoded = jwt.verify(token, "mentor");
    const { name, username, languages, expertise } = req.body;
    const image = req.file ? req.file.path : req.body.image;

    const languagesArray = languages
      ? languages.split(",").map((lang) => lang.trim())
      : [];
    const expertiseArray = languages
      ? expertise.split(",").map((lang) => lang.trim())
      : [];

    const updatedMentor = await Mentor.findByIdAndUpdate(
      decoded.mentor.id,
      {
        name,
        username,
        image,
        languages: languagesArray,
        expertise: expertiseArray,
      },
      { new: true }
    );

    res.json({
      name: updatedMentor.name,
      username: updatedMentor.username,
      email: updatedMentor.email,
      photo: updatedMentor.photo,
      languages: updatedMentor.languages,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Example with Node.js and Express
app.get("/getmentors", async (req, res) => {
  try {
    const { search, category } = req.query;
    console.log("Search:", search);
    console.log("Category:", category);

    const query = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { expertise: { $regex: search, $options: "i" } },
        { category: { $regex: search, $options: "i" } },
      ];
    }

    if (category) {
      const trimmedCategory = category.trim(); // Ensure category is trimmed
      console.log(`Querying category: "${trimmedCategory}"`);
      query.category = { $regex: trimmedCategory, $options: "i" }; // Allow partial matches
    }
    console.log("MongoDB Query:", query);

    const mentors = await Mentor.find(query);
    res.json({ data: mentors });
  } catch (error) {
    console.error("Error fetching mentors:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

app.get("/getmentor/:id", async (req, res) => {
  try {
    const mentor = await Mentor.findById(req.params.id);
    if (!mentor) {
      return res.status(404).json({ error: "Mentor not found" });
    }
    res.json(mentor);
  } catch (error) {
    console.error("Error fetching mentor:", error);
    res.status(500).json({ error: "Server error" });
  }
});

// User //

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  username: { type: String, required: true },
  email: { type: String, required: true },
  password: { type: String, required: true },
  photo: { type: String },
  languages: [String],
});

const User = mongoose.model("User", userSchema);

app.post("/usersignup", upload.single("photo"), async (req, res) => {
  try {
    const { name, username, email, password, languages } = req.body;
    const photo = req.file ? req.file.path : "";

    const languagesArray = languages
      ? languages.split(",").map((lang) => lang.trim())
      : [];

    const check = await User.findOne({ email });
    if (check) {
      return res.status(400).json({ errors: "User already exists" });
    }

    const user = new User({
      name,
      username,
      email,
      password,
      photo,
      languages: languagesArray,
    });

    await user.save();

    const data = {
      user: {
        id: user._id,
      },
    };

    const token = jwt.sign(data, "user", { expiresIn: "1h" });
    res.json({
      token,
      name: user.name,
      username: user.username,
      email: user.email,
      photo: user.photo,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

app.post("/userlogin", async (req, res) => {
  try {
    const user = await User.findOne({ email: req.body.email });
    if (!user) {
      return res.status(400).json({ errors: "Incorrect email or password" });
    }
    const passwordMatch = req.body.password === user.password;
    if (!passwordMatch) {
      return res.status(400).json({ errors: "Incorrect email or password" });
    }
    const data = {
      user: {
        id: user._id,
      },
    };
    const token = jwt.sign(data, "user", { expiresIn: "1h" });
    return res.json({
      token,
      name: user.name,
      username: user.username,
      email: user.email,
      photo: user.photo,
      languages: user.languages,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
});

// Update user profile
app.put("/userProfile", upload.single("photo"), async (req, res) => {
  try {
    const token = req.headers.authorization.split(" ")[1];
    const decoded = jwt.verify(token, "user");
    const { name, username, languages } = req.body;
    const photo = req.file ? req.file.path : req.body.photo;

    const languagesArray = languages
      ? languages.split(",").map((lang) => lang.trim())
      : [];

    const updatedUser = await User.findByIdAndUpdate(
      decoded.user.id,
      {
        name,
        username,
        photo,
        languages: languagesArray,
      },
      { new: true }
    );

    res.json({
      name: updatedUser.name,
      username: updatedUser.username,
      email: updatedUser.email,
      photo: updatedUser.photo,
      languages: updatedUser.languages,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

const librarySchema = new mongoose.Schema({
  PDF: { type: String },
  title: { type: String, required: true },
});

const Library = mongoose.model("Library", librarySchema);

const Storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "./Files");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const Upload = multer({ storage: Storage });

// Correct route definition
app.post("/Upload-files", Upload.single("file"), async (req, res) => {
  console.log(req.file);
  const title = req.body.title;
  const FileName = req.file.filename;
  try {
    await Library.create({
      title: title,
      PDF: FileName,
    });
    res.json({ message: "File uploaded successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Get all books (PDFs)
app.get("/get-files", async (req, res) => {
  const searchTerm = req.query.search || ""; // Get search term from query parameter
  try {
    // Find files where title contains searchTerm (case-insensitive)
    const files = await Library.find({
      title: new RegExp(searchTerm, "i"), // Case-insensitive search
    });
    res.json(files);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

const STORAGE = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "./Assignments"); // Make sure this directory exists
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const UPLOAD = multer({ storage: STORAGE });

// Define Mongoose schema and model
const assignmentSchema = new mongoose.Schema({
  Assignment: { type: String },
  Title: { type: String, required: true },
});

const Assignment = mongoose.model("Assignment", assignmentSchema);

// Handle file upload
// Handle file upload
app.post(
  "/Upload-assignments",
  UPLOAD.single("assignment"),
  async (req, res) => {
    console.log(req.file);
    const Title = req.body.title; // Make sure this matches the frontend field name
    const FileName = req.file.filename;

    try {
      await Assignment.create({
        Assignment: FileName,
        Title: Title,
      });
      res.json({ message: "Assignment uploaded successfully" });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Internal Server Error" });
    }
  }
);

// Get all books (PDFs) with optional search query
app.get("/get-files", async (req, res) => {
  try {
    const searchQuery = req.query.search || ""; // Get search query from URL parameters
    const files = await Library.find({
      title: { $regex: searchQuery, $options: "i" }, // Case-insensitive search
    });
    res.json(files);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Endpoint to fetch assignments
// Endpoint to fetch assignments// Endpoint to fetch assignments
app.get("/assignments", async (req, res) => {
  try {
    const assignments = await Assignment.find({}, "Title Assignment");
    console.log("Fetched assignments:", assignments); // Debugging the output
    res.json(assignments);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch assignments" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
