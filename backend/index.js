import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// ✅ OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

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

// ✅ AI generate-plan route (same endpoint)
app.post("/generate-plan", async (req, res) => {
  try {
    const { subjects, dailyHours, examDate } = req.body;

    if (!subjects || !dailyHours || !examDate) {
      return res.status(400).json({ error: "Missing input data" });
    }

    const prompt = `
You are a study planner assistant.
Create a day-wise study plan in JSON only.

Input:
Subjects: ${subjects.join(", ")}
Daily hours: ${dailyHours}
Exam date: ${examDate}

Output format (JSON only):
{
  "plan": [
    {
      "day": "Day 1",
      "subject": "DBMS",
      "hours": 2,
      "tasks": ["...","..."]
    }
  ]
}
Rules:
- Keep tasks practical
- Distribute subjects evenly
- No extra text outside JSON
`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
    });

    const text = response.choices[0].message.content;

    // ✅ Try parsing JSON output
    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch {
      // fallback if AI adds extra text
      return res.status(200).json({ raw: text });
    }

    return res.json(parsed);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error: "AI error" });
  }
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
