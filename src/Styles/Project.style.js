// src/styles/Projects.styles.js

export const projectsStyles = {
  sectionHeader: {
    display: "flex",
    alignItems: "center",
    mb: 4,
    gap: 1.5,
  },
  headerTitle: {
    color: "#F3F4F4",
    letterSpacing: "1px",
    borderLeft: "5px solid #5F9598",
    pl: 2,
  },
  // Individual Project Card Styling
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
      borderColor: "#5F9598", // Glow effect
      boxShadow: "0px 10px 30px rgba(0,0,0,0.5)",
    },
  },
  cardContent: {
    p: 3,
    flexGrow: 1,
  },
  iconHeader: {
    display: "flex",
    justifyContent: "space-between",
    mb: 2,
  },
  folderIcon: {
    color: "#5F9598",
    fontSize: "2rem",
  },
  projectTitle: {
    fontWeight: "bold",
    mb: 1.5,
    color: "#F3F4F4",
  },
  projectDescription: {
    color: "rgba(243, 244, 244, 0.7)",
    fontSize: "0.95rem",
    lineHeight: 1.6,
    mb: 3,
  },
  tagChip: {
    bgcolor: "rgba(95, 149, 152, 0.1)",
    color: "#5F9598",
    borderRadius: "8px",
    fontWeight: "600",
    fontSize: "0.75rem",
    border: "1px solid rgba(95, 149, 152, 0.3)",
  },
};