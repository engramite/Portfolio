import React from "react";
import { Box, Typography, List, ListItem } from "@mui/material";

function Certifications() {
  return (
    <Box sx={{ mb: 5 }}>
      <Typography variant="h5" fontWeight="bold">
        Certifications
      </Typography>

      <List>
        <ListItem>Web Development Bootcamp</ListItem>
        <ListItem>JavaScript Fundamentals</ListItem>
        <ListItem>Database Management Training</ListItem>
      </List>
    </Box>
  );
}

export default Certifications;