// Header.js
import React from "react";
import { AppBar, Toolbar, IconButton, Box, Typography } from "@mui/material";
import { ShoppingCart, AccountCircle } from "@mui/icons-material";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import logo from "../../../images/logo.png";

const Header = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useSelector((state) => state.user);

  return (
    <AppBar
      position="static"
      sx={{
        backgroundColor: "white",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
      }}
    >
      <Toolbar
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          minHeight: "60px",
        }}
      >
        
        <Box
          onClick={() => navigate("/")}
          sx={{
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            position: "relative",
          }}
        >
          <img
            src={logo}
            alt="Logo"
            style={{
              height: "100px",
              width: "auto",
            }}
          />
        </Box>

        {/* Nav Links and Icons */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Typography
            sx={{
              cursor: "pointer",
              color: "black",
              fontSize: "1.2rem",
              fontWeight: "bold",
              fontFamily: "'Times New Roman', Times, serif",
            }}
            onClick={() => navigate("/")}
          >
            Home
          </Typography>
          <Typography
            sx={{
              cursor: "pointer",
              color: "black",
              fontSize: "1.2rem",
              fontWeight: "bold",
              fontFamily: "'Times New Roman', Times, serif",
            }}
            onClick={() => navigate("/products")}
          >
            Products
          </Typography>
          <Typography
            sx={{
              cursor: "pointer",
              color: "black",
              fontSize: "1.2rem",
              fontWeight: "bold",
              fontFamily: "'Times New Roman', Times, serif",
            }}
            onClick={() => navigate("/about")}
          >
            About
          </Typography>
          <Typography
            sx={{
              cursor: "pointer",
              color: "black",
              fontSize: "1.2rem",
              fontWeight: "bold",
              fontFamily: "'Times New Roman', Times, serif",
            }}
            onClick={() => navigate("/contact")}
          >
            Contact
          </Typography>

          <IconButton color="inherit" onClick={() => navigate("/cart")}>
            <ShoppingCart sx={{ color: "black" }} />
          </IconButton>

          <IconButton
            color="inherit"
            onClick={() => navigate(isAuthenticated ? "/account" : "/login")}
          >
            <AccountCircle sx={{ color: "black" }} />
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
