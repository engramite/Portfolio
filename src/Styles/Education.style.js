// src/styles/Education.styles.js

export const educationStyles = {
  headerBox: {
    display: "flex", 
    alignItems: "center", 
    mb: 4, 
    gap: 1.5 
  },
  headerIcon: {
    color: "#5F9598", 
    fontSize: "2rem"
  },
  headerText: {
    color: "#F3F4F4", 
    letterSpacing: "1px"
  },
  // Grid Card Styling (Matches Projects.js)
  card: {
    height: "100%",
    display: "flex",
    flexDirection: "column",
    bgcolor: "background.paper", // #0D2B3A
    color: "#F3F4F4",
    borderRadius: "20px",
    border: "1px solid #1D546D",
    transition: "all 0.3s ease-in-out",
    "&:hover": {
      transform: "translateY(-8px)",
      borderColor: "#5F9598",
      boxShadow: "0px 10px 30px rgba(0,0,0,0.5)",
    },
  },
  cardContent: {
    p: 3,
    display: "flex",
    flexDirection: "column",
    height: "100%",
  },
  dateBadge: {
    alignSelf: "flex-start",
    bgcolor: "rgba(95, 149, 152, 0.1)",
    color: "#5F9598",
    px: 1.5,
    py: 0.5,
    borderRadius: "8px",
    fontSize: "0.75rem",
    fontWeight: "bold",
    mb: 2,
    border: "1px solid rgba(95, 149, 152, 0.3)",
  },
  levelTitle: {
    color: "#5F9598",
    fontWeight: "bold",
    fontSize: "1.1rem",
    mb: 0.5,
  },
  schoolName: {
    color: "#F3F4F4",
    fontWeight: "600",
    mb: 2,
  },
  description: {
    color: "rgba(243, 244, 244, 0.7)",
    fontSize: "0.9rem",
    lineHeight: 1.6,
  }
};