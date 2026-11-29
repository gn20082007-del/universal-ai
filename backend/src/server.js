import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import chatRouter from "./routes/chat.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: "1mb" }));

app.get("/", (req, res) => {
  res.json({
    name: "Universal AI",
    version: "1.0.0",
    status: "online"
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "healthy",
    aiProvider: "ollama",
    model: process.env.AI_MODEL || "llama3.2:1b"
  });
});

app.use("/api/chat", chatRouter);

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Universal AI running on port ${PORT}`);
});
