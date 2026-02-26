// src/styles/Navbar.styles.js

export const navbarStyles = {
  wrapper: {
    position: "sticky",
    top: 0,
    zIndex: 1100,
    py: 2,
    backgroundColor: "transparent",
  },
  appBar: {
    borderRadius: "50px",
    backgroundColor: "#1D546D", // Your Primary Blue
    px: { xs: 2, md: 3 },
  },
  logoBox: {
    display: "flex", 
    alignItems: "center", 
    gap: 1, 
    cursor: "pointer" 
  },
  logoIcon: {
    color: "#5F9598", 
    fontSize: "1.8rem",
    animation: "spin 10s linear infinite",
    "@keyframes spin": {
      "0%": { transform: "rotate(0deg)" },
      "100%": { transform: "rotate(360deg)" }
    }
  },
  logoText: {
    fontWeight: 800,
    color: "#F3F4F4",
    letterSpacing: "1px",
    display: { xs: "none", sm: "block" }
  },
  desktopNav: {
    display: { xs: "none", md: "flex" }, 
    gap: 0.2 
  },
  navButton: {
    color: "#F3F4F4",
    fontSize: "0.8rem",
    fontWeight: 600,
    textTransform: "capitalize",
    minWidth: "auto",
    px: 1.5,
    "&:hover": {
      color: "#5F9598",
      backgroundColor: "rgba(95, 149, 152, 0.08)",
    },
  },
  mobileMenuPaper: {
    sx: {
      bgcolor: "#1D546D",
      color: "#F3F4F4",
      borderRadius: "15px",
      mt: 1.5,
      minWidth: "180px"
    },
  },
};