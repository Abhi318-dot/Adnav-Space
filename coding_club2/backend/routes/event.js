const express = require("express");
const router = express.Router();
const Event = require("../models/Event");

// Create Event (Admin)
router.post("/create", async (req, res) => {
  const event = new Event(req.body);
  await event.save();
  res.send("Event created");
});

// Get Events
router.get("/", async (req, res) => {
  const events = await Event.find();
  res.json(events);
});

module.exports = router;