import express from "express";
import { askAI } from "../services/aiService.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { message, history = [] } = req.body;

    if (typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        success: false,
        error: "Please provide a message."
      });
    }

    if (!Array.isArray(history) || history.length > 20) {
      return res.status(400).json({
        success: false,
        error: "Invalid conversation history."
      });
    }

    const result = await askAI(message.trim(), history);

    res.json({
      success: true,
      message: result.answer,
      model: result.model,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error("Chat error:", error.message);

    res.status(503).json({
      success: false,
      error: "Universal AI could not connect to its AI model."
    });
  }
});

export default router;
