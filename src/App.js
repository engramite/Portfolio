import React from "react";
import { CssBaseline, ThemeProvider, createTheme, GlobalStyles } from "@mui/material";
import Navbar from "./Navbar";
import Home from "./Home";

const theme = createTheme({
  palette: {
    primary: { main: "#1D546D" },   // Mid Blue
    secondary: { main: "#5F9598" }, // Muted Teal/Sage
    background: {
      default: "#061E29",           // Deep Dark Blue
      paper: "#0D2B3A",             // Slightly lighter for Cards
    },
    text: {
      primary: "#F3F4F4",           // Off-White
      secondary: "#5F9598",
    },
  },
  typography: {
    fontFamily: "Poppins, sans-serif",
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <GlobalStyles styles={{ html: { scrollBehavior: "smooth" } }} />
      <Navbar />
      <Home />
    </ThemeProvider>
  );
}

export default App;