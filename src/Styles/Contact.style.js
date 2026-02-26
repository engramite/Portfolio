// src/styles/Contact.styles.js

export const contactStyles = {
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
  infoSection: {
    pr: { md: 4 }
  },
  infoTitle: {
    color: "#F3F4F4", 
    fontWeight: "bold", 
    mb: 2 
  },
  infoDescription: {
    color: "rgba(243, 244, 244, 0.7)", 
    mb: 4, 
    lineHeight: 1.7 
  },
  iconButton: {
    color: "#5F9598",
    border: "1px solid #1D546D",
    "&:hover": {
      bgcolor: "rgba(95, 149, 152, 0.1)",
      borderColor: "#5F9598",
    },
  },
  // Custom styling for the TextFields
  textField: {
    mb: 3,
    "& .MuiOutlinedInput-root": {
      color: "#F3F4F4",
      "& fieldset": { borderColor: "#1D546D" },
      "&:hover fieldset": { borderColor: "#5F9598" },
      "&.Mui-focused fieldset": { borderColor: "#5F9598" },
    },
    "& .MuiInputLabel-root": {
      color: "rgba(243, 244, 244, 0.5)",
      "&.Mui-focused": { color: "#5F9598" },
    },
  },
  submitBtn: {
    bgcolor: "#5F9598",
    color: "#061E29",
    fontWeight: "bold",
    py: 1.5,
    borderRadius: "12px",
    "&:hover": {
      bgcolor: "#F3F4F4",
      color: "#061E29",
    },
  },
};