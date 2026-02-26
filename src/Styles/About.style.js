// src/styles/About.styles.js

export const aboutStyles = {
  mainGrid: {
    alignItems: "center",
    mt: 2,
  },
  headerBox: {
    display: "flex",
    alignItems: "center",
    gap: 1.5,
    mb: { xs: 2, md: 0 },
    justifyContent: { xs: "center", md: "flex-start" },
  },
  headerIcon: {
    color: "#5F9598", // Your Teal accent
    fontSize: "2.5rem",
  },
  headerText: {
    color: "#F3F4F4",
    letterSpacing: "1px",
  },
  contentPaper: {
    elevation: 0,
    bgcolor: "background.paper", // #0D2B3A
    p: { xs: 3, md: 5 },
    borderRadius: "20px",
    border: "1px solid #1D546D",
    position: "relative",
    overflow: "hidden",
    // The decorative teal bar on the left
    "&::before": {
      content: '""',
      position: "absolute",
      top: 0,
      left: 0,
      width: "6px",
      height: "100%",
      bgcolor: "#5F9598",
    },
  },
  bodyText: {
    color: "#F3F4F4",
    lineHeight: 1.8,
    fontSize: "1.15rem",
    opacity: 0.9,
  },
  quoteText: {
    mt: 3,
    color: "#5F9598",
    fontWeight: "600",
    fontStyle: "italic",
    borderTop: "1px solid rgba(95, 149, 152, 0.2)",
    pt: 2,
    display: "inline-block",
  },
};