const express = require("express");
const cors = require("cors");
const app = express();

require("./db");

app.use(cors());
app.use(express.json());

const dataRoutes = require("./routes/dataRoutes");
app.use("/", dataRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
}); 