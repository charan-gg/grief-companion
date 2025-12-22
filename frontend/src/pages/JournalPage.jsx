import React, { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Card,
  CardContent,
  Box,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Paper,
} from "@mui/material";
import API from "../api/api";

const getMoodColor = (mood) => {
  if (mood <= 2) return "#f44336";
  if (mood === 3) return "#ff9800";
  return "#4caf50";
};

const JournalPage = () => {
  const [journals, setJournals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [popupOpen, setPopupOpen] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");

  const showPopup = (message) => {
    setPopupMessage(message);
    setPopupOpen(true);
  };

  const handleClosePopup = () => setPopupOpen(false);

  const fetchJournals = async () => {
    try {
      const res = await API.get("/chat/journal");
      if (res.data.success) {
        setJournals(res.data.journals);
      } else setError("Failed to fetch journals");
    } catch {
      setError("Error fetching journals");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJournals();
  }, []);

  if (loading) return (
    <Container sx={{ py: 5, textAlign: "center" }}>
      <CircularProgress />
    </Container>
  );

  if (error) return (
    <Container sx={{ py: 5, textAlign: "center" }}>
      <Typography color="error">{error}</Typography>
    </Container>
  );

  return (
    <Box sx={{ minHeight: "100vh", background: "linear-gradient(135deg,#FFB88C 0%,#DE6262 100%)", py: 6 }}>
      <Container maxWidth="md">
        <Paper elevation={4} sx={{ p: 3, borderRadius: 4, background: "rgba(255,255,255,0.95)", boxShadow: "0 12px 30px rgba(0,0,0,0.08)" }}>
          <Typography variant="h4" gutterBottom fontWeight="bold" align="center" sx={{ mb: 4 }}>
            📝 Your Journals
          </Typography>

          {journals.length === 0 ? (
            <Typography align="center" color="text.secondary">
              No journals found. Start by writing one in the Dashboard!
            </Typography>
          ) : (
            journals.map((chat) => (
              <Card key={chat._id} sx={{ mb: 3, borderRadius: 3, boxShadow: "0 6px 18px rgba(0,0,0,0.05)", transition: "0.3s", "&:hover": { transform: "translateY(-2px)" } }}>
                <CardContent>
                  <Box sx={{ mb: 1, display: "flex", alignItems: "center", gap: 1 }}>
                    <Box sx={{ width: 14, height: 14, borderRadius: "50%", bgcolor: getMoodColor(chat.mood) }} />
                    <Typography variant="subtitle2" color="text.secondary">
                      Mood Rating: {chat.mood} / 5
                    </Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ ml: "auto" }}>
                      {new Date(chat.createdAt).toLocaleString()}
                    </Typography>
                  </Box>

                  {chat.messages.filter((m) => m.role === "user").map((msg, idx) => (
                    <Typography key={idx} sx={{ mb: 1 }}>
                      {msg.content}
                    </Typography>
                  ))}
                </CardContent>
              </Card>
            ))
          )}
        </Paper>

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
      </Container>
    </Box>
  );
};

export default JournalPage;
