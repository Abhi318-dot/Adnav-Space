const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");

const app = express();

app.use(express.static("public"));
app.use(bodyParser.json());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/codingClubDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Schema
const MemberSchema = new mongoose.Schema({
    name: String,
    email: String
});

const Member = mongoose.model("Member", MemberSchema);

// API
app.post("/join", async (req, res) => {
    const { name, email } = req.body;

    const newMember = new Member({ name, email });
    await newMember.save();

    res.json({ message: "Joined Successfully!" });
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});