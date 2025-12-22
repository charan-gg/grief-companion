import React from "react";
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        background: "linear-gradient(90deg, #ff9966 0%, #ff5e62 100%)", // warm gradient
        borderRadius: "0 0 16px 16px",
        mb: 2,
      }}
    >
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography
          variant="h5"
          sx={{
            fontWeight: 600,
            fontFamily: "Poppins, sans-serif",
            letterSpacing: "0.5px",
          }}
        >
          Grief Companion
        </Typography>
        <Box>
          <Button color="inherit" component={Link} to="/" sx={{ mx: 1 }}>
            Home
          </Button>
          {token ? (
            <>
              <Button color="inherit" component={Link} to="/dashboard" sx={{ mx: 1 }}>
                Dashboard
              </Button>
              <Button color="inherit" component={Link} to="/journal" sx={{ mx: 1 }}>
                My Journals
              </Button>
              <Button
                color="inherit"
                onClick={handleLogout}
                sx={{
                  mx: 1,
                  border: "1px solid white",
                  borderRadius: 2,
                  "&:hover": { backgroundColor: "rgba(255,255,255,0.2)" },
                }}
              >
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button color="inherit" component={Link} to="/login" sx={{ mx: 1 }}>
                Login
              </Button>
              <Button
                variant="contained"
                sx={{
                  backgroundColor: "#fff",
                  color: "#ff5e62",
                  mx: 1,
                  borderRadius: 2,
                  fontWeight: 500,
                  "&:hover": { backgroundColor: "#ffe0e0" },
                }}
                component={Link}
                to="/register"
              >
                Register
              </Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
