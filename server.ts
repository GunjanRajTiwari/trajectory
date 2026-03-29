import express from "express";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import path from "path";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// API Route for Career Analysis
app.post("/api/analyze", async (req, res) => {
  try {
    const { userProfile } = req.body;

    if (!userProfile) {
      return res.status(400).json({ error: "User profile is required" });
    }

    const systemInstruction = `You are an expert labor market economist. Analyze this profile. Return a JSON object with: riskScore (0-100 integer), riskReason (1 sentence string), and adjacentPivots (array of 3 objects containing targetRole, matchPercentage, and missingSkills array). The pivots MUST be highly relevant and realistic.`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Profile: ${JSON.stringify(userProfile)}`,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            riskScore: { type: Type.INTEGER },
            riskReason: { type: Type.STRING },
            adjacentPivots: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  targetRole: { type: Type.STRING },
                  matchPercentage: { type: Type.INTEGER },
                  missingSkills: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                  }
                },
                required: ["targetRole", "matchPercentage", "missingSkills"]
              }
            }
          },
          required: ["riskScore", "riskReason", "adjacentPivots"]
        }
      },
    });

    const result = JSON.parse(response.text);
    res.json(result);
  } catch (error) {
    console.error("Analysis Error:", error);
    res.status(500).json({ error: "Failed to analyze profile" });
  }
});

// API Route for Generating Lessons
app.post("/api/generate-lesson", async (req, res) => {
  try {
    const { selectedPivot, missingSkills } = req.body;

    if (!selectedPivot || !missingSkills) {
      return res.status(400).json({ error: "Pivot and missing skills are required" });
    }

    const systemInstruction = `Act as a fun, Gen-Z tech mentor. Create a 5-day micro-learning syllabus to teach ${missingSkills.join(", ")} for someone transitioning to a ${selectedPivot.targetRole} role. Return a JSON array of 5 lessons. Each lesson must have a catchy title, an emoji, a conceptSummary (explained using a real-world, fun analogy), and a quickQuiz object containing a question, an array of 4 options, and the correctAnswer string.`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Pivot: ${JSON.stringify(selectedPivot)}, Missing Skills: ${JSON.stringify(missingSkills)}`,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              emoji: { type: Type.STRING },
              conceptSummary: { type: Type.STRING },
              quickQuiz: {
                type: Type.OBJECT,
                properties: {
                  question: { type: Type.STRING },
                  options: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                  },
                  correctAnswer: { type: Type.STRING }
                },
                required: ["question", "options", "correctAnswer"]
              }
            },
            required: ["title", "emoji", "conceptSummary", "quickQuiz"]
          }
        }
      },
    });

    const result = JSON.parse(response.text);
    res.json(result);
  } catch (error) {
    console.error("Lesson Generation Error:", error);
    res.status(500).json({ error: "Failed to generate lessons" });
  }
});

// Vite middleware for development
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
