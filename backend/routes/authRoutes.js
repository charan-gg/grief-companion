import express from "express";
import { registerUser, loginUser } from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";
import { saveChatDirect, testHuggingFace } from "../ai/chatController.js"; // testAI = HuggingFace/Gemini test function

const router = express.Router();

// Auth routes
router.post("/register", registerUser);   // Register new user
router.post("/login", loginUser);         // Login (returns persistent token)
router.get("/me", protect, (req, res) => {
  res.json(req.user);                     // Fetch user profile
});

// Chat routes
router.post("/save-chat", protect, saveChatDirect);   // Save chat with mood
router.get("/test-ai", protect, testHuggingFace);              // Generate mood summary (renamed for clarity)

export default router;
