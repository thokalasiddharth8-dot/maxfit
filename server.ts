import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-loaded GenAI client to prevent crashing on boot if key is missing
let aiClient: any = null;
function getGenAI() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable is not configured.");
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// API Route for AI Coach
app.post("/api/coach", async (req, res) => {
  try {
    const { messages } = req.body;
    
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Invalid messages format" });
    }

    try {
      const ai = getGenAI();
      
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: messages,
        config: {
          systemInstruction: "You are MAXFIT Coach, a professional, motivating, and friendly personal fitness and nutrition assistant. Guide the user towards their health and fitness goals. Offer practical, clear, science-backed workout advice, diet plans, and motivational quotes. Use markdown, lists, and bold text for clarity. Keep responses highly actionable and positive.",
        }
      });

      res.json({ text: response.text });
    } catch (aiError: any) {
      console.warn("AI integration failed, falling back to offline fitness guidance:", aiError.message);
      
      // Smart offline fallback logic
      const lastMessage = messages[messages.length - 1];
      const userText = typeof lastMessage === 'string' ? lastMessage : 
                       (lastMessage.parts && lastMessage.parts[0]?.text) || 
                       (Array.isArray(lastMessage) ? "" : "");
      
      let reply = "Hello! I am MAXFIT Coach. It looks like my live AI connection is offline right now (make sure to set your GEMINI_API_KEY in Secrets!). Let me give you some standard expert guidance based on your message:\n\n";
      
      const lower = String(userText).toLowerCase();
      if (lower.includes("workout") || lower.includes("exercise") || lower.includes("routine") || lower.includes("gym")) {
        reply += "**Workout Tip:** Consistency beats intensity! Aim for 3-5 sessions per week, focusing on progressive overload. Keep your warmups to 5-10 minutes (jumping jacks, light jogging, dynamic stretching) and rest 60-90 seconds between compound sets.\n\nHere is a quick full-body recommendation:\n1. Goblet Squats (3 sets x 10 reps)\n2. Push-ups or Dumbbell Bench (3 sets x 12 reps)\n3. Dumbbell Rows or Pull-ups (3 sets x 10 reps)\n4. Plank hold (3 sets x 45s)";
      } else if (lower.includes("diet") || lower.includes("food") || lower.includes("calories") || lower.includes("protein") || lower.includes("eat")) {
        reply += "**Nutrition Tip:** Fuel your muscles with 1.6g to 2.2g of protein per kilogram of body weight. Focus on whole foods, lean meats, eggs, Greek yogurt, complex carbs (oats, brown rice), and healthy fats (avocado, nuts).\n\nIf your goal is Fat Loss, aim for a 300-500 calorie deficit daily. If your goal is Muscle Gain, aim for a 200-400 calorie surplus.";
      } else if (lower.includes("water") || lower.includes("hydrate")) {
        reply += "**Hydration Tip:** Hydration is key for performance and joint health! Aim for 3-4 liters of water daily, drinking around 250ml every hour during your active periods. This also optimizes muscle protein synthesis and energy levels.";
      } else {
        reply += "**General Wellness Advice:** Make sure to complete 7-8 hours of sleep each night, track your steps (aim for 10,000 steps daily for dynamic fat burning), and check your BMR/BMI in our Calculator tab to understand your exact baseline requirements! Keep pushing, you've got this!";
      }
      
      res.json({ text: reply });
    }
  } catch (error: any) {
    console.error("Coach Route Error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req: any, res: any) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
