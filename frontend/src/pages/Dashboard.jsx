import React, { useState, useEffect, useCallback } from "react";
import {
  Container,
  Box,
  Typography,
  Card,
  Fade,
  Button,
} from "@mui/material";
import { CSVLink } from "react-csv";
import ChatBox from "../components/ChatBox";
import ChatSummary from "../components/ChatSummary";
import MoodHistory from "../components/MoodHistory";
import API from "../api/api";

// Uplifting quotes
const quotes = [
  "Every day may not be good, but there’s something good in every day.",
  "Healing takes time, and that’s perfectly okay.",
  "You are stronger than you think, and loved more than you know.",
  "Small steps in the right direction can turn out to be the biggest step of your life.",
  "Peace begins the moment you choose to let go of what you can’t control.",
  "You have survived 100% of your hardest days. Keep going.",
  "Be gentle with yourself; you’re doing the best you can.",
  "Even the darkest night will end, and the sun will rise.",
  "Your feelings are valid, and it’s okay to feel them all.",
  "Progress, no matter how small, is still progress.",
  "Every moment is a fresh beginning.",
  "Self-care is giving the world the best of you, instead of what’s left of you.",
  "You are enough just as you are.",
  "Difficult roads often lead to beautiful destinations.",
  "Your story isn’t over yet; the best chapters are still ahead.",
  "Happiness can be found even in the smallest of moments.",
  "Trust the timing of your life.",
  "Your struggles today are preparing you for a stronger tomorrow.",
  "Celebrate the small wins; they lead to big victories.",
  "You are capable of amazing things."
];

const Dashboard = () => {
  const [journals, setJournals] = useState([]);
  const [averageMood, setAverageMood] = useState(0);
  const [summary, setSummary] = useState("");
  const [quote, setQuote] = useState(quotes[Math.floor(Math.random() * quotes.length)]);
  const [fadeIn, setFadeIn] = useState(true);

  // Fetch journals
  const fetchJournals = useCallback(async () => {
    try {
      const res = await API.get("/chat/journal");
      if (res.data.success) {
        const journalsData = res.data.journals;
        setJournals(journalsData);

        const avg = journalsData.length
          ? journalsData.reduce((acc, j) => acc + j.mood, 0) / journalsData.length
          : 0;
        setAverageMood(avg);
      }
    } catch (err) {
      console.error("Failed to fetch journals:", err);
      setJournals([]);
      setAverageMood(0);
    }
  }, []);

  useEffect(() => {
    fetchJournals();
  }, [fetchJournals]);

  // Quote rotation
  useEffect(() => {
    const interval = setInterval(() => {
      setFadeIn(false);
      setTimeout(() => {
        const newQuote = quotes[Math.floor(Math.random() * quotes.length)];
        setQuote(newQuote);
        setFadeIn(true);
      }, 500);
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  // CSV headers and data
  const csvHeaders = [
    { label: "Journal", key: "index" },
    { label: "Mood", key: "mood" },
    { label: "Entry", key: "text" },
    { label: "Date", key: "date" },
  ];

  const csvData = journals.map((j, i) => ({
    index: i + 1,
    mood: j.mood,
    text: j.messages?.find((m) => m.role === "user")?.content || "",
    date: j.createdAt ? new Date(j.createdAt).toLocaleString() : "",
  }));

  return (
    <Container
      maxWidth="lg"
      sx={{
        py: 5,
        minHeight: "100vh",
        background: "linear-gradient(135deg, #fff5e1 0%, #ffe0e0 100%)",
      }}
    >
      {/* Header */}
      <Typography
        variant="h4"
        fontWeight="bold"
        gutterBottom
        align="center"
        sx={{ fontFamily: "Poppins, sans-serif", color: "#ff5e62", mb: 5 }}
      >
        🪶 Emotional Journal Dashboard
      </Typography>

      {/* Top Row: Quote + ChatBox */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", lg: "row" },
          gap: 4,
          mb: 5,
        }}
      >
        {/* Quote */}
        <Box sx={{ flex: 1 }}>
          <Fade in={fadeIn} timeout={800}>
            <Card
              sx={{
                p: 3,
                borderRadius: 3,
                boxShadow: 4,
                minHeight: 250,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                background: "linear-gradient(145deg, #ffe5d9, #fff1e6)",
              }}
            >
              <Typography
                variant="h6"
                fontStyle="italic"
                color="text.secondary"
                textAlign="center"
                sx={{ fontFamily: "Poppins, sans-serif" }}
              >
                “{quote}”
              </Typography>
            </Card>
          </Fade>
        </Box>

        {/* ChatBox */}
        <Box sx={{ flex: 2 }}>
          <ChatBox summary={summary} setSummary={setSummary} onNewJournal={fetchJournals} />
        </Box>
      </Box>

      {/* Bottom Row: Average Mood + MoodHistory */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", lg: "row" },
          gap: 4,
        }}
      >
        {/* Average Mood */}
        <Card
          sx={{
            flex: 1,
            p: 3,
            borderRadius: 3,
            boxShadow: 4,
            background: "linear-gradient(145deg, #fff, #ffeaea)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            minHeight: 220,
          }}
        >
          <Typography variant="h6" gutterBottom>
            Average Mood
          </Typography>
          <Typography variant="h5" fontWeight="bold" gutterBottom>
            {averageMood.toFixed(1)} / 5
          </Typography>

          <Box
            sx={{
              width: "80%",
              height: 20,
              borderRadius: 5,
              backgroundColor: "#e0e0e0",
              overflow: "hidden",
            }}
          >
            <Box
              sx={{
                width: `${(averageMood / 5) * 100}%`,
                height: "100%",
                bgcolor:
                  averageMood >= 4
                    ? "#4caf50"
                    : averageMood >= 2.5
                    ? "#ff9800"
                    : "#f44336",
                transition: "width 0.5s ease-in-out",
              }}
            />
          </Box>

          {/* Export CSV Button */}
          <Box sx={{ mt: 3, width: "100%", textAlign: "center" }}>
            <CSVLink data={csvData} headers={csvHeaders} filename="journals.csv" style={{ textDecoration: "none" }}>
              <Button
                variant="contained"
                sx={{
                  background: "linear-gradient(90deg, #FF9A8B, #FF6F61)",
                  textTransform: "none",
                  fontWeight: "bold",
                  "&:hover": {
                    background: "linear-gradient(90deg, #FF6F61, #FF9A8B)",
                  },
                }}
              >
                Export as CSV
              </Button>
            </CSVLink>
          </Box>
        </Card>

        {/* Mood History */}
        <Card
          sx={{
            flex: 2,
            p: 3,
            borderRadius: 3,
            boxShadow: 4,
            background: "linear-gradient(145deg, #fff, #ffeaea)",
            minHeight: 220,
          }}
        >
          <MoodHistory journals={journals} />
        </Card>
      </Box>

      {/* Summary Section */}
      {summary && (
        <Box mt={5}>
          <ChatSummary summary={summary} />
        </Box>
      )}
    </Container>
  );
};

export default Dashboard;
