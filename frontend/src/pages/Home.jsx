import React from "react";
import { Container, Typography, Box, Button, Paper } from "@mui/material";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <Box sx={{ minHeight: "100vh", background: "linear-gradient(135deg,#FFB88C 0%,#DE6262 100%)", display: "flex", alignItems: "center", pt: 6 }}>
      <Container maxWidth="md">
        <Paper elevation={6} sx={{ p: 6, borderRadius: 5, background: "rgba(255,255,255,0.95)", boxShadow: "0 12px 30px rgba(0,0,0,0.12)", textAlign: "center" }}>
          <Typography variant="h3" sx={{ fontWeight: 700, mb: 2, color: "#2D3142" }}>
            Welcome to Grief Companion 🌿
          </Typography>
          <Typography variant="h6" sx={{ mb: 4, color: "#4a4e69" }}>
            A safe digital space for healing, journaling, and emotional support.
          </Typography>
          <Button variant="contained" size="large" onClick={() => navigate("/login")} sx={{ background: "linear-gradient(90deg,#6a11cb 0%,#2575fc 100%)", color: "white", borderRadius: 3, px: 5, py: 1.5, fontWeight: 600 }}>
            Get Started
          </Button>
        </Paper>
      </Container>
    </Box>
  );
};

export default Home;
