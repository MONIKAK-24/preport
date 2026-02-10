import express from "express";
import OpenAI from "openai";

const router = express.Router();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

router.post("/study-plan", async (req, res) => {
  try {
    const { subject, hours, days } = req.body;

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "user",
          content: `Create a ${days}-day study plan for ${subject} studying ${hours} hours per day`
        }
      ],
    });

    res.json({
      plan: response.choices[0].message.content,
    });
  } catch (error) {
    res.status(500).json({ error: "AI error" });
  }
});

export default router;
