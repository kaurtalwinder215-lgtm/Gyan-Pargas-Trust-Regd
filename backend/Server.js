const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const multer = require("multer");
const path = require("path");

// Models
const User = require("./Models/User");
const Student = require("./Models/Student");
const SelectedEvent = require("./Models/SelectedEvent");
const NewUser = require("./Models/UserData"); 
const Log = require("./Models/Log");// ← ONLY THIS IS USED

dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads"))); // Serve uploaded images

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log("MongoDB connection error:", err));

/* ----------------- MULTER CONFIG ----------------- */

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/"); // Folder to save images
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

/* ----------------- USER ROUTES ----------------- */

// Create homepage users
app.post("/api/users", async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.status(201).json({ message: "User created successfully!", user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// Get homepage users
app.get("/api/users", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* ------------ NEWUSER REGISTRATION ROUTES ------------- */

// Create NewUser
app.post("/api/newusers", async (req, res) => {
  try {
    const user = new NewUser(req.body);
    await user.save();
    res.status(201).json({ message: "User created successfully!", user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all NewUsers
app.get("/api/newusers", async (req, res) => {
  try {
    const users = await NewUser.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* ----------------- STUDENT ROUTES ----------------- */

// Create student with image upload
app.post("/api/students", upload.single("image"), async (req, res) => {
  try {
    const { title, date, location, description, time, expectedAttendees } = req.body;

    const student = new Student({
      title,
      date,
      location,
      description,
      time,
      expectedAttendees,
      image: req.file ? req.file.filename : null
    });

    await student.save();
    res.status(201).json({ message: "Student created successfully!", student });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all students
app.get("/api/students", async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete student
app.delete("/api/students/:id", async (req, res) => {
  try {
    await Student.findByIdAndDelete(req.params.id);
    res.json({ message: "Student deleted successfully!" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.delete("/api/newusers/:id", async (req, res) => {
  try {
    await NewUser.findByIdAndDelete(req.params.id);
    res.json({ message: "user deleted successfully!" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* ----------------- EVENT ROUTES ----------------- */


app.post("/api/logic", async (req, res) => {
  try {
    const logic = new Log(req.body);
    await logic.save();
    res.status(201).json({ message: "Event saved successfully!", logic});
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.get("/api/logic", async (req, res) => {
  try {
    const logics = await Log.find();
    res.json(logics);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* ----------------- LOGIN ROUTE ----------------- */

app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await NewUser.findOne({ Email: email });

    if (!user) 
    {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    if (user.Password !== password) 
    {
      return res.status(400).json({ success: false, message: "Incorrect password" });
    }

    res.json({ success: true, message: "Login successful", user });
  } catch (err) 
  {
    res.status(500).json({ success: false, message: err.message });
  }
});

app.post("/api/loginn", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await NewUser.findOne({ Email: email });

    if (!user) 
    {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    if (user.Password !== password)
    {
      return res.status(400).json({ success: false, message: "Incorrect password" });
    }

    res.json({ success: true, message: "Login successful", user });
  } catch (err) 
  {
    res.status(500).json({ success: false, message: err.message });
  }
});


/* ----------------- DELETE SELECTED EVENT ----------------- */
app.delete("/api/selectedEvents/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const deletedEvent = await SelectedEvent.findByIdAndDelete(id);
    if (!deletedEvent) 
    {
      return res.status(404).json({ message: "Event not found" });
    }
    res.json({ message: "Event deleted successfully!" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.post("/api/selectedEvents", async (req, res) => {
  try {
    const user = new SelectedEvent(req.body);
    await user.save();
    res.status(201).json({ message: "User created successfully!", user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get homepage users
app.get("/api/selectedEvents", async (req, res) => {
  try {
    const users = await SelectedEvent.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


/* ----------------- START SERVER ----------------- */

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
