// src/Skills.js
import React from "react";
import { Box, Typography, LinearProgress, Grid } from "@mui/material";
import TerminalIcon from "@mui/icons-material/Terminal";
import { skillsStyles } from "./Styles/Skills.style"; // Import design

function SkillBar({ skill, value }) {
  return (
    <Box sx={skillsStyles.skillBarWrapper}>
      <Box sx={skillsStyles.labelBox}>
        <Typography variant="body1" sx={skillsStyles.skillName}>
          {skill}
        </Typography>
        <Typography variant="body2" sx={skillsStyles.percentage}>
          {value}%
        </Typography>
      </Box>
      <LinearProgress variant="determinate" value={value} sx={skillsStyles.progressTrack} />
    </Box>
  );
}

function Skills() {
  const skillsData = [
    { name: "React JS", level: 80 },
    { name: "JavaScript", level: 85 },
    { name: "PHP", level: 75 },
    { name: "MySQL", level: 70 },
  ];

  return (
    <Box>
      <Box sx={skillsStyles.headerBox}>
        <TerminalIcon sx={skillsStyles.headerIcon} />
        <Typography variant="h4" fontWeight="bold" sx={skillsStyles.headerText}>
          Technical Skills
        </Typography>
      </Box>

      <Box sx={skillsStyles.mainCard}>
        <Grid container spacing={4}>
          {skillsData.map((s, i) => (
            <Grid item xs={12} md={6} key={i}>
              <SkillBar skill={s.name} value={s.level} />
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
}

export default Skills;