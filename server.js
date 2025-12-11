const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

require("./db");
const CleanEnergy = require("./models/CleanEnergyData");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// GET all
app.get("/api/data", async (req, res) => {
  try {
    const data = await CleanEnergy.find().sort({ year: 1 });
    res.json(data);
  } catch (err) {
    console.error("GET /api/data error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// GET by year
app.get("/api/data/:year", async (req, res) => {
  try {
    const year = parseInt(req.params.year);
    const data = await CleanEnergy.findOne({ year });
    if (!data) return res.status(404).json({ error: "Year not found" });
    res.json(data);
  } catch (err) {
    console.error("GET /api/data/:year error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// POST new  ✅
app.post("/api/data", async (req, res) => {
  try {
    const { year, percentage, method, impact, image } = req.body;

    if (
      year === undefined ||
      percentage === undefined ||
      !method ||
      !impact ||
      !image
    ) {
      return res
        .status(400)
        .json({ error: "year, percentage, method, impact, image are required" });
    }

    const item = new CleanEnergy({
      year: Number(year),
      percentage: Number(percentage),
      method,
      impact,
      image
    });

    await item.save();
    res.json({ message: "added", item });
  } catch (err) {
    console.error("POST /api/data error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// UPDATE
app.put("/api/data/:year", async (req, res) => {
  try {
    const year = parseInt(req.params.year);
    await CleanEnergy.updateOne({ year }, { $set: req.body });
    res.json({ message: "updated" });
  } catch (err) {
    console.error("PUT /api/data/:year error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// DELETE
app.delete("/api/data/:year", async (req, res) => {
  try {
    const year = parseInt(req.params.year);
    await CleanEnergy.deleteOne({ year });
    res.json({ message: "deleted" });
  } catch (err) {
    console.error("DELETE /api/data/:year error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

app.listen(5000, () =>
  console.log("🚀 Server running on http://localhost:5000")
);
