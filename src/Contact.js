// src/Contact.js
import React, { useState } from "react";
import { Box, Typography, TextField, Button, Grid, Stack, IconButton } from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import EmailIcon from "@mui/icons-material/Email";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import GitHubIcon from "@mui/icons-material/GitHub";
import { contactStyles } from "./Styles/Contact.style"; // Import design

function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Message sent by ${formData.name}!`);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <Box>
      <Box sx={contactStyles.headerBox}>
        <EmailIcon sx={contactStyles.headerIcon} />
        <Typography variant="h4" fontWeight="bold" sx={contactStyles.headerText}>
          Contact Me
        </Typography>
      </Box>

      <Grid container spacing={5}>
        <Grid item xs={12} md={5}>
          <Box sx={contactStyles.infoSection}>
            <Typography variant="h5" sx={contactStyles.infoTitle}>Let's Connect</Typography>
            <Typography sx={contactStyles.infoDescription}>
              I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
            </Typography>
            <Stack direction="row" spacing={2}>
              <IconButton sx={contactStyles.iconButton}><LinkedInIcon /></IconButton>
              <IconButton sx={contactStyles.iconButton}><GitHubIcon /></IconButton>
            </Stack>
          </Box>
        </Grid>

        <Grid item xs={12} md={7}>
          <Box component="form" onSubmit={handleSubmit}>
            <TextField fullWidth label="Full Name" name="name" value={formData.name} onChange={handleChange} required sx={contactStyles.textField} />
            <TextField fullWidth label="Email Address" name="email" type="email" value={formData.email} onChange={handleChange} required sx={contactStyles.textField} />
            <TextField fullWidth label="Message" name="message" multiline rows={4} value={formData.message} onChange={handleChange} required sx={contactStyles.textField} />
            <Button type="submit" variant="contained" fullWidth endIcon={<SendIcon />} sx={contactStyles.submitBtn}>
              Send Message
            </Button>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}

export default Contact;