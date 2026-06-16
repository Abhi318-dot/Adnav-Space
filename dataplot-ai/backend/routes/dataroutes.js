const express = require("express");
const router = express.Router();
const Data = require("../model/Data");

router.post("/analyze", async (req, res) => {
  try {
    const nums = req.body.numbers.split(",").map(Number);

    const sum = nums.reduce((a, b) => a + b, 0);
    const mean = sum / nums.length;

    const saved = new Data({ numbers: nums, sum, mean });
    await saved.save();

    res.json({ sum, mean });
  } catch (err) {
    res.status(500).json({ error: "Error processing data" });
  }
});

module.exports = router;