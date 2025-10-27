// ===============================
// 🎓 Student Management System
// Using Node.js, Express, and MongoDB (Mongoose)
// Follows MVC principles in a single file
// ===============================

const express = require("express");
const mongoose = require("mongoose");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// ✅ Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/studentdb", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ Connected to MongoDB"))
.catch((err) => console.error("❌ MongoDB connection error:", err));

// ===============================
// 🧠 Model (Mongoose Schema)
// ===============================
const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Student name is required"],
    trim: true,
  },
  age: {
    type: Number,
    required: [true, "Age is required"],
    min: [1, "Age must be greater than 0"],
  },
  course: {
    type: String,
    required: [true, "Course is required"],
  },
}, { timestamps: true });

const Student = mongoose.model("Student", studentSchema);

// ===============================
// 🧩 Controller (Business Logic)
// ===============================

// CREATE a new student
app.post("/students", async (req, res) => {
  try {
    const { name, age, course } = req.body;
    const newStudent = new Student({ name, age, course });
    await newStudent.save();

    res.status(201).json({ success: true, message: "Student created", data: newStudent });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// READ all students
app.get("/students", async (req, res) => {
  try {
    const students = await Student.find();
    res.json({ success: true, data: students });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// READ student by ID
app.get("/students/:id", async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student)
      return res.status(404).json({ success: false, message: "Student not found" });

    res.json({ success: true, data: student });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// UPDATE student by ID
app.put("/students/:id", async (req, res) => {
  try {
    const updatedStudent = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedStudent)
      return res.status(404).json({ success: false, message: "Student not found" });

    res.json({ success: true, message: "Student updated", data: updatedStudent });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// DELETE student by ID
app.delete("/students/:id", async (req, res) => {
  try {
    const deletedStudent = await Student.findByIdAndDelete(req.params.id);
    if (!deletedStudent)
      return res.status(404).json({ success: false, message: "Student not found" });

    res.json({ success: true, message: "Student deleted", data: deletedStudent });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ===============================
// 🌐 Root Route
// ===============================
app.get("/", (req, res) => {
  res.send("🎓 Welcome to the Student Management System using MVC and MongoDB!");
});

// ===============================
// 🚀 Start Server
// ===============================
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
