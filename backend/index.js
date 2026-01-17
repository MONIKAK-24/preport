import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Root route
app.get("/", (req, res) => {
  res.send("PrePort backend is running ✅");
});

// Test route
app.get("/api/test", (req, res) => {
  res.json({
    message: "PrePort backend test endpoint is working!",
    timestamp: new Date(),
  });
});

// Mock generate-plan route
app.post("/generate-plan", (req, res) => {
  const { subjects, dailyHours, examDate } = req.body;

  if (!subjects || !dailyHours || !examDate) {
    return res.status(400).json({ error: "Missing input data" });
  }

  // Create a simple mocked plan
  const plan = subjects.map((sub, i) => ({
    day: `Day ${i + 1}`,
    subject: sub,
    hours: Math.min(dailyHours, 3), // limit per subject
    tasks: [`Study chapter 1 of ${sub}`, `Practice 5 questions of ${sub}`],
  }));

  res.json({ plan });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
