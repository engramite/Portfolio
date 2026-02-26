import React from "react";
import { Container, Box, Stack } from "@mui/material";
import Hero from "./Hero";
import About from "./About";
import Education from "./Education";
import Skills from "./Skills";
import Projects from "./Projects";
import Experience from "./Experience";
import Contact from "./Contact";

function Home() {
  return (
    <Box>
      <Box id="home"><Hero /></Box>
      
      <Container maxWidth="lg">
        {/* Consistent spacing between sections without editing every file */}
        <Stack spacing={12} sx={{ py: 10 }}>
          <Box id="about"><About /></Box>
          <Box id="education"><Education /></Box>
          <Box id="skills"><Skills /></Box>
          <Box id="projects"><Projects /></Box>
          <Box id="experience"><Experience /></Box>
          <Box id="contact"><Contact /></Box>
        </Stack>
      </Container>
    </Box>
  );
}

export default Home;