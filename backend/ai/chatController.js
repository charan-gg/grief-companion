import Chat from "../models/Chat.js";
import fetch from "node-fetch";

// -----------------------------
// Get all journals for the logged-in user
// -----------------------------
export const getUserJournals = async (req, res) => {
  try {
    const userId = req.user._id;
    const journals = await Chat.find({ user: userId }).sort({ createdAt: -1 });
    res.json({ success: true, journals });
  } catch (error) {
    console.error("Error fetching user journals:", error);
    res.status(500).json({ success: false, message: "Failed to fetch journals", error: error.message });
  }
};

// -----------------------------
// Existing saveChatDirect function
// -----------------------------
export const saveChatDirect = async (req, res) => {
  if (!req.user) return res.status(401).json({ error: "Not authorized" });

  const { messages, mood } = req.body;

  if (!messages || !Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: "Messages must be a non-empty array" });
  }

  if (mood === undefined || mood === null) {
    return res.status(400).json({ error: "Mood is required" });
  }

  if (typeof mood !== "number" || mood < 1 || mood > 10) {
    return res.status(400).json({ error: "Mood must be a number between 1 and 5" });
  }

  try {
    const chat = new Chat({
      user: req.user._id,
      messages: messages.map(msg => ({
        role: msg.role,
        content: msg.content,
      })),
      mood,
    });

    await chat.save();

    res.status(201).json({ success: true, chat });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to save chat" });
  }
};

// -----------------------------
// Test Hugging Face -> Mood + Summary
// -----------------------------
export const testHuggingFace = async (req, res) => {
  try {
    const lastChats = await Chat.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .limit(5);

    if (lastChats.length < 5) {
      return res.status(400).json({
        message: `You need at least 5 journal entries to generate an AI summary. You currently have ${lastChats.length}.`,
      });
    }

    // 🧹 Step 1: Extract only user messages
    const journalEntries = lastChats.map(chat =>
      chat.messages
        .filter(m => m.role === "user")
        .map(m => m.content.trim())
        .join(" ")
    );

    // 🧩 Step 2: Combine clean journal content
    const combinedText = journalEntries.join(" ");

    // Limit length to model capacity
    const trimmedText = combinedText.slice(0, 2000);

    // 🧠 Step 3: Send directly to summarization model (no instruction text)
    const response = await fetch(
      "https://router.huggingface.co/hf-inference/models/facebook/bart-large-cnn",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.HF_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          inputs: trimmedText,
          parameters: { max_length: 200 },
        }),
      }
    );

    const result = await response.json();
    console.log("Hugging Face raw result:", result);

    let summary;
    if (Array.isArray(result) && result[0]?.summary_text) {
      summary = result[0].summary_text;
    } else if (result?.error) {
      summary = `Model error: ${result.error}`;
    } else {
      summary = "No summary generated.";
    }

    // 🪄 Save summary as new chat
    const summaryChat = new Chat({
      user: req.user._id,
      messages: [
        { role: "system", content: "Mood Summary" },
        { role: "assistant", content: summary },
      ],
      mood: 3,
    });

    await summaryChat.save();

    res.json({ success: true, summary });
  } catch (error) {
    console.error("Error in testHuggingFace:", error);
    res.status(500).json({ message: "Error generating summary", error: error.message });
  }
};

