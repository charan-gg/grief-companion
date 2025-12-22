import React, { useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  TextField,
  Typography,
  Slider,
  Stack,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import API from "../api/api";

const ChatBox = ({ summary, setSummary, onNewJournal }) => {
  const [journal, setJournal] = useState("");
  const [mood, setMood] = useState(5);
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [popupOpen, setPopupOpen] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");

  const showPopup = (message) => {
    setPopupMessage(message);
    setPopupOpen(true);
  };
  const handleClosePopup = () => setPopupOpen(false);

  const handleSave = async () => {
    if (!journal.trim()) {
      showPopup("⚠️ Please write something in your journal before saving.");
      return;
    }

    try {
      setLoading(true);
      setSuccessMsg("");
      await API.post("/chat/save", {
        messages: [{ role: "user", content: journal }],
        mood,
      });
      setJournal("");
      setSuccessMsg("✅ Your journal entry has been saved successfully!");
      if (onNewJournal) onNewJournal();
    } catch (err) {
      console.error(err);
      showPopup(err.response?.data?.error || "❌ Failed to save your journal entry.");
    } finally {
      setLoading(false);
    }
  };

  const handleSummarize = async () => {
    try {
      setLoading(true);
      const res = await API.get("/chat/summary");
      if (res.data.summary) {
        setSummary(res.data.summary);
      } else {
        showPopup("⚠️ No summary available. Save some journals first.");
      }
    } catch (err) {
      console.error(err);
      showPopup(err.response?.data?.message || "❌ Failed to generate AI summary.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card
      sx={{
        p: 3,
        borderRadius: 3,
        boxShadow: 4,
        background: "linear-gradient(145deg, #fff5e1, #ffe0e0)",
      }}
    >
      <CardContent>
        <Stack spacing={3}>
          <Box>
            <Typography variant="h6" gutterBottom fontWeight="600">
              Write about your day
            </Typography>
            <TextField
              multiline
              fullWidth
              rows={6}
              placeholder="Express your thoughts or feelings..."
              value={journal}
              onChange={(e) => setJournal(e.target.value)}
            />
          </Box>

          <Box>
            <Typography gutterBottom fontWeight="500">
              Mood Rating
            </Typography>
            <Slider
              value={mood}
              onChange={(e, val) => setMood(val)}
              step={1}
              marks
              min={1}
              max={5}
              valueLabelDisplay="auto"
              sx={{
                "& .MuiSlider-thumb": {
                  backgroundColor: "#ff5e62",
                },
                "& .MuiSlider-track": {
                  backgroundColor: "#ff9966",
                },
              }}
            />
          </Box>

          <Stack direction="row" spacing={2}>
            <Button
              variant="contained"
              onClick={handleSave}
              disabled={loading}
              fullWidth
              sx={{
                textTransform: "none",
                borderRadius: 3,
                background: "linear-gradient(90deg, #ff9966, #ff5e62)",
                "&:hover": { background: "linear-gradient(90deg, #ff5e62, #ff9966)" },
              }}
            >
              {loading ? <CircularProgress size={24} /> : "Save Journal"}
            </Button>

            <Button
              variant="outlined"
              color="secondary"
              onClick={handleSummarize}
              disabled={loading}
              fullWidth
              sx={{
                textTransform: "none",
                borderRadius: 3,
                borderColor: "#ff5e62",
                color: "#ff5e62",
                "&:hover": { backgroundColor: "rgba(255,94,98,0.1)" },
              }}
            >
              {loading ? <CircularProgress size={24} /> : "AI Summarize"}
            </Button>
          </Stack>

          {successMsg && (
            <Typography color="success.main" align="center" sx={{ mt: 2 }}>
              {successMsg}
            </Typography>
          )}
        </Stack>
      </CardContent>

      <Dialog open={popupOpen} onClose={handleClosePopup}>
        <DialogTitle sx={{ fontWeight: "bold" }}>Notice</DialogTitle>
        <DialogContent>
          <Typography>{popupMessage}</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClosePopup} variant="contained" color="primary">
            OK
          </Button>
        </DialogActions>
      </Dialog>
    </Card>
  );
};

export default ChatBox;
