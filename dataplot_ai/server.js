const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/dataplot", {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(()=>console.log("DB Connected"));

// Simple route
app.get("/", (req,res)=>{
  res.send("Backend running");
});

app.listen(5000, ()=>{
  console.log("Server running on port 5000");
});
;
app.post("/contact", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    console.log(name, email, message);

    res.send("Data received");
  } catch (err) {
    console.log(err);
    res.status(500).send("Error");
  }
});