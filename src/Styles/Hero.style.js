// src/styles/Hero.styles.js
export const heroStyles = {
  heroWrapper: {
    minHeight: { xs: "auto", md: "70vh" },
    display: "flex",
    alignItems: "center",
    backgroundColor: "#061E29",
    pt: { xs: 8, md: 4 },
    pb: { xs: 8, md: 4 },
  },
  contentBox: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexDirection: { xs: "column-reverse", md: "row" },
    gap: 4,
  },
  textSection: {
    maxWidth: { xs: "100%", md: "60%" },
  },
  overline: {
    color: "#5F9598",
    fontWeight: "bold",
    fontSize: "1rem",
  },
  mainTitle: {
    color: "#F3F4F4",
    fontWeight: "bold",
    mt: 1,
    mb: 2,
    fontSize: { xs: "2.5rem", md: "3.5rem" },
  },
  description: {
    color: "#F3F4F4",
    lineHeight: 1.8,
    fontSize: "1.1rem",
    opacity: 0.9,
    mb: 4,
  },
  downloadBtn: {
    bgcolor: "#5F9598",
    color: "#061E29",
    fontWeight: "bold",
    px: 3,
    py: 1.5,
    borderRadius: "12px",
    "&:hover": { bgcolor: "#F3F4F4" },
  },
  avatarImage: {
    height: { xs: "250px", md: "400px" },
    width: "auto",
    objectFit: "contain",
    filter: "drop-shadow(0px 10px 20px rgba(95, 149, 152, 0.3))",
    transition: "transform 0.3s ease",
    "&:hover": {
      transform: "scale(1.02)",
    },
  },
};