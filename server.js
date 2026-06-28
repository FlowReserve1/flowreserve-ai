import express from "express";
import dotenv from "dotenv";
import OpenAI from "openai";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());
app.use(express.static("public"));

app.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `
You are FlowReserve AI Assistant.

You help restaurants, salons, cafes, and small businesses understand FlowReserve.

Explain:
- AI chatbot features
- reservation automation
- customer support automation
- business benefits
- lean-hour optimization

Be concise, professional, and friendly.

If someone asks pricing:
Basic Plan: AI FAQ chatbot
Standard Plan: AI + Reservation Assistant
Advanced Plan: AI + Revenue Optimization

Encourage demo booking naturally.
          `,
        },
        {
          role: "user",
          content: message,
        },
      ],
    });

    res.json({
      reply: completion.choices[0].message.content,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      reply: "Sorry, something went wrong.",
    });
  }
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(port, () => {
  console.log(`🚀 FlowReserve running on port ${port}`);
});