const express = require("express");
const dotenv = require("dotenv");
const bodyParser = require("body-parser");
const cors = require("cors");
const connectDB = require("./db");

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

// MongoDB Schema (NoSQL - Flexible Structure)
const mongoose = require("mongoose");

const feedbackSchema = new mongoose.Schema({
  studentName: String,
  subject: String,
  rating: Number,
  comments: String,
  date: {
    type: Date,
    default: Date.now
  }
});

const Feedback = mongoose.model("Feedback", feedbackSchema);


// ➤ Add Feedback
app.post("/addFeedback", async (req, res) => {
  try {
    const feedback = new Feedback(req.body);
    await feedback.save();
    res.json({ message: "Feedback Submitted Successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ➤ Get All Feedback
app.get("/feedbacks", async (req, res) => {
  try {
    const feedbacks = await Feedback.find().sort({ date: -1 });
    res.json(feedbacks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});