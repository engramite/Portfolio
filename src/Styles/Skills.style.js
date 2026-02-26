// src/styles/Skills.styles.js

export const skillsStyles = {
  headerBox: {
    display: "flex",
    alignItems: "center",
    mb: 4,
    gap: 1.5,
  },
  headerIcon: {
    color: "#5F9598",
    fontSize: "2rem",
  },
  headerText: {
    color: "#F3F4F4",
    letterSpacing: "1px",
  },
  mainCard: {
    bgcolor: "background.paper", // #0D2B3A
    p: { xs: 3, md: 5 },
    borderRadius: "20px",
    border: "1px solid #1D546D",
  },
  // Style for the individual skill bars
  skillBarWrapper: {
    mb: 3,
  },
  labelBox: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    mb: 1,
  },
  skillName: {
    color: "#F3F4F4",
    fontWeight: "600",
  },
  percentage: {
    color: "#5F9598",
    fontWeight: "bold",
  },
  progressTrack: {
    height: 10,
    borderRadius: 5,
    backgroundColor: "#061E29",
    border: "1px solid #1D546D",
    "& .MuiLinearProgress-bar": {
      borderRadius: 5,
      backgroundColor: "#5F9598",
    },
  },
};