// src/Hero.js
import React from "react";
import { Box, Container, Typography, Button, Stack } from "@mui/material";
import DownloadIcon from "@mui/icons-material/Download";
import profileImage from "./Images/avatar.png";
import { heroStyles } from "./Styles/Hero.style"; // Import design code

function Hero() {
  return (
    <Box sx={heroStyles.heroWrapper}>
      <Container maxWidth="lg">
        <Box sx={heroStyles.contentBox}>
          
          <Box sx={heroStyles.textSection}>
            <Typography variant="overline" sx={heroStyles.overline}>
              Future IT Professional
            </Typography>
            <Typography variant="h2" sx={heroStyles.mainTitle}>
              Heya, I'm <span style={{ color: "#5F9598" }}>[Jed Ismael D. Polong]</span> 👋
            </Typography>
            <Typography sx={heroStyles.description}>
              I’m a BSIT student passionate about building modern web applications...
            </Typography>

            <Stack direction="row" spacing={2}>
              <Button variant="contained" startIcon={<DownloadIcon />} sx={heroStyles.downloadBtn}>
                Download CV
              </Button>
            </Stack>
          </Box>

          <Box
            component="img"
            src={profileImage}
            alt="Profile"
            sx={heroStyles.avatarImage}
          />
        </Box>
      </Container>
    </Box>
  );
}

export default Hero;