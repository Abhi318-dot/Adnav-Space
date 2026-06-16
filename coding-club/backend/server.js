const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Sample Data
let events = [
  { title: "Hackathon 2026" },
  { title: "Web Dev Bootcamp" }
];

// API
app.get("/events", (req, res) => {
  res.json(events);
});

// Server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
const mongoose = require("mongoose");

mongoose.connect("mongodb://localhost:27017/codingclub");

const EventSchema = new mongoose.Schema({
  title: String
});

const Event = mongoose.model("Event", EventSchema);