// src/styles/Experience.styles.js

export const experienceStyles = {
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
  card: {
    bgcolor: "background.paper", // #0D2B3A
    borderRadius: "20px",
    border: "1px solid #1D546D",
    color: "#F3F4F4",
  },
  infoRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    flexWrap: "wrap",
  },
  roleText: {
    color: "#5F9598",
    fontWeight: "bold",
  },
  companyText: {
    color: "#F3F4F4",
    opacity: 0.9,
  },
  dateBadge: {
    bgcolor: "#1D546D",
    px: 2,
    py: 0.5,
    borderRadius: "10px",
    fontWeight: "600",
    mt: { xs: 1, md: 0 },
  },
  divider: {
    my: 2,
    borderColor: "rgba(95, 149, 152, 0.2)",
  },
  descriptionItem: {
    display: "flex",
    gap: 1.5,
    alignItems: "flex-start",
  },
  checkIcon: {
    color: "#5F9598",
    fontSize: "1.2rem",
    mt: 0.3,
  },
  descriptionText: {
    color: "rgba(243, 244, 244, 0.8)",
    lineHeight: 1.6,
  },
};