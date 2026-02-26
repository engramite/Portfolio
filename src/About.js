// src/About.js
import React from "react";
import { Box, Typography, Paper, Grid } from "@mui/material";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
// IMPORT THE DESIGN CODE HERE
import { aboutStyles } from "./Styles/About.style"; 

function About() {
  return (
    <Box>
      <Grid container spacing={4} sx={aboutStyles.mainGrid}>
        
        {/* Left Side: Header */}
        <Grid item xs={12} md={3}>
          <Box sx={aboutStyles.headerBox}>
            <PersonOutlineIcon sx={aboutStyles.headerIcon} />
            <Typography variant="h4" fontWeight="bold" sx={aboutStyles.headerText}>
              About
            </Typography>
          </Box>
        </Grid>

        {/* Right Side: Content */}
        <Grid item xs={12} md={9}>
          <Paper sx={aboutStyles.contentPaper}>
            <Typography variant="body1" sx={aboutStyles.bodyText}>
              Motivated **BSIT student** with a strong foundation in web development, 
              database management, and system design. I am deeply passionate about 
              building efficient, user-friendly applications that solve real-world problems. 
            </Typography>
            
            <Typography variant="body1" sx={aboutStyles.quoteText}>
              "My goal is to bridge the gap between complex backend logic and 
              seamless user experiences."
            </Typography>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}

export default About;