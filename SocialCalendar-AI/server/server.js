
const express = require("express");
const path = require("path");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "../public")));

let aiClient;

async function getAI() {
    if (!process.env.GEMINI_API_KEY) {
        throw new Error("Gemini API key is missing in .env");
    }

    if (!aiClient) {
        const { GoogleGenAI } = await import("@google/genai");
        aiClient = new GoogleGenAI({
            apiKey: process.env.GEMINI_API_KEY
        });
    }

    return aiClient;
}

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "../public/index.html"));
});

app.post("/api/generate-calendar", async (req, res) => {
    try {
        const {
            platform,
            niche,
            audience,
            goal,
            duration,
            postsPerWeek
        } = req.body;

        if (!platform || !niche || !duration) {
            return res.status(400).json({
                success: false,
                error: "Platform, niche and duration are required."
            });
        }

        const prompt = `
You are SocialCalendar AI, an expert social media strategist.

Create a practical social media content calendar.

Platform: ${platform}
Business/Niche: ${niche}
Target Audience: ${audience || "General audience"}
Marketing Goal: ${goal || "Increase engagement"}
Duration: ${duration}
Posts Per Week: ${postsPerWeek || 3}

Return a JSON array only. Do not use Markdown code fences.

Each object must contain:
{
  "day": "Day 1",
  "platform": "Instagram",
  "contentType": "Reel",
  "topic": "Post topic",
  "caption": "Engaging caption",
  "hashtags": ["#example", "#socialmedia"],
  "bestTime": "6:00 PM",
  "status": "Planned"
}

Create a realistic calendar with varied content ideas.
`;

        const ai = await getAI();

        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: prompt
        });

        const raw = response.text.trim();

        const cleaned = raw
            .replace(/^```json\s*/i, "")
            .replace(/^```\s*/, "")
            .replace(/\s*```$/, "");

        const calendar = JSON.parse(cleaned);

        res.json({
            success: true,
            calendar
        });

    } catch (error) {
        console.error("Calendar generation error:", error);

        res.status(500).json({
            success: false,
            error: error.message || "Unable to generate calendar."
        });
    }
});

app.listen(PORT, () => {
    console.log(`SocialCalendar AI running at http://localhost:${PORT}`);
});
