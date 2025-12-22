import express from "express";
import { saveChatDirect, testHuggingFace, getUserJournals } from "./chatController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Save a chat
router.post("/save", protect, saveChatDirect);

// Generate AI summary
router.get("/summary", protect, testHuggingFace);

// ✅ Fetch all journals for current user
router.get("/journal", protect, getUserJournals);

export default router;
