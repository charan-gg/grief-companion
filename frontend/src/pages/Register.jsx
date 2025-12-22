import { useState } from "react";
import { TextField, Button, Container, Box, Typography, Paper } from "@mui/material";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
      await API.post("/auth/register", { name, email, password });
      navigate("/login");
    } catch {
      alert("Registration failed. Try again later.");
    }
  };

  return (
    <Box sx={{ minHeight: "100vh", background: "linear-gradient(135deg,#FFB88C 0%,#DE6262 100%)", display: "flex", alignItems: "center", pt: 0 }}>
      <Container maxWidth="sm">
        <Paper elevation={6} sx={{ p: 5, borderRadius: 4, background: "rgba(255,255,255,0.95)", boxShadow: "0 12px 30px rgba(0,0,0,0.12)" }}>
          <Typography variant="h4" textAlign="center" sx={{ mb: 3, fontWeight: 700, color: "#2D3142" }}>
            Create Your Account 🌸
          </Typography>
          <Box>
            <TextField fullWidth label="Name" value={name} onChange={(e) => setName(e.target.value)} sx={{ mb: 2 }} />
            <TextField fullWidth label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} sx={{ mb: 2 }} />
            <TextField fullWidth label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} sx={{ mb: 3 }} />
            <Button variant="contained" fullWidth onClick={handleRegister} sx={{ background: "linear-gradient(90deg,#6a11cb 0%,#2575fc 100%)", py: 1.2, fontWeight: 600, borderRadius: 3 }}>
              Register
            </Button>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default Register;
